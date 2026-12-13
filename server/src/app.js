import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import nodemailer from 'nodemailer'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '../.env') })

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_SUBJECT_LENGTH = 150
const MAX_MESSAGE_LENGTH = 5000

function getAllowedOrigins(value = '') {
  const origins = typeof value === 'string' ? value : ''
  return new Set(origins.split(',').map((origin) => origin.trim()).filter(Boolean))
}

function sanitizeSingleLine(value) {
  const clean = [...value.normalize('NFKC')]
    .map((character) => {
      const codePoint = character.codePointAt(0)
      return codePoint <= 0x1f || (codePoint >= 0x7f && codePoint <= 0x9f) ? ' ' : character
    })
    .join('')

  return clean
    .replace(/\s+/g, ' ')
    .trim()
}

function sanitizeMessage(value) {
  const clean = [...value.normalize('NFKC').replace(/\r\n?/g, '\n')]
    .filter((character) => {
      const codePoint = character.codePointAt(0)
      const control = codePoint <= 0x1f || (codePoint >= 0x7f && codePoint <= 0x9f)
      return !control || character === '\n' || character === '\t'
    })
    .join('')

  return clean
    .trim()
}

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please submit a valid contact form.' }
  }

  if (Object.hasOwn(body, 'website') && (typeof body.website !== 'string' || body.website.trim())) {
    return { spam: true }
  }

  if (![body.name, body.email, body.subject, body.message].every((value) => typeof value === 'string')) {
    return { error: 'Please provide your name, a valid email, a subject, and a message.' }
  }

  const submission = {
    name: sanitizeSingleLine(body.name),
    email: sanitizeSingleLine(body.email),
    subject: sanitizeSingleLine(body.subject),
    message: sanitizeMessage(body.message),
  }

  if (
    submission.name.length < 2 ||
    submission.name.length > MAX_NAME_LENGTH ||
    submission.email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(submission.email) ||
    submission.subject.length < 2 ||
    submission.subject.length > MAX_SUBJECT_LENGTH ||
    submission.message.length < 10 ||
    submission.message.length > MAX_MESSAGE_LENGTH
  ) {
    return { error: 'Please check the form fields and try again.' }
  }

  return { submission }
}

function createTransporter(env) {
  const hasCredentials =
    EMAIL_PATTERN.test(env.EMAIL_USER || '') &&
    env.EMAIL_APP_PASSWORD &&
    EMAIL_PATTERN.test(env.RECEIVER_EMAIL || '')
  if (!hasCredentials) return null

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: env.EMAIL_USER,
      pass: env.EMAIL_APP_PASSWORD.replace(/\s+/g, ''),
    },
  })
}

function recipientWasAccepted(info, recipient) {
  return Array.isArray(info.accepted) && info.accepted.some((accepted) => {
    const address = typeof accepted === 'string' ? accepted : accepted?.address
    return typeof address === 'string' && address.toLowerCase() === recipient.toLowerCase()
  })
}

export function createApp({ env = process.env, mailTransporter } = {}) {
  const allowedOrigins = getAllowedOrigins(env.FRONTEND_ORIGINS)
  const transporter = mailTransporter ?? createTransporter(env)
  const app = express()

  app.disable('x-powered-by')
  if (env.TRUST_PROXY === '1') app.set('trust proxy', 1)

  app.use(
    cors({
      origin(origin, callback) {
        callback(null, Boolean(origin && allowedOrigins.has(origin)))
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
      maxAge: 600,
    }),
  )
  app.use(express.json({ limit: '25kb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({ error: 'Too many messages were submitted. Please try again later.' })
    },
  })

  app.post(
    '/api/contact',
    (req, res, next) => {
      const origin = req.get('origin')
      if (!origin || !allowedOrigins.has(origin)) {
        return res.status(403).json({ error: 'This website is not allowed to submit the contact form.' })
      }
      next()
    },
    contactLimiter,
    async (req, res) => {
      const result = validateSubmission(req.body)
      if (result.spam) {
        return res.status(400).json({ error: 'Please submit a valid contact form.' })
      }
      if (result.error) {
        return res.status(400).json({ error: result.error })
      }
      if (!transporter) {
        return res.status(503).json({ error: 'The email service is not configured. Please email me directly.' })
      }

      const { name, email, subject, message } = result.submission
      const submittedAt = new Date()
      const localTime = submittedAt.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'long',
      })

      try {
        const delivery = await transporter.sendMail({
          from: { name: 'Portfolio Contact Form', address: env.EMAIL_USER },
          to: env.RECEIVER_EMAIL,
          replyTo: { name, address: email },
          subject: `Portfolio enquiry: ${subject}`,
          text: [
            'New portfolio contact form submission',
            '',
            `Name: ${name}`,
            `Email: ${email}`,
            `Subject: ${subject}`,
            `Submitted: ${localTime} (Asia/Kolkata)`,
            `Submitted (UTC): ${submittedAt.toISOString()}`,
            '',
            'Message:',
            message,
          ].join('\n'),
        })
        if (!recipientWasAccepted(delivery, env.RECEIVER_EMAIL)) {
          throw new Error('SMTP server did not accept the configured recipient.')
        }
      } catch (error) {
        console.error('Contact email delivery failed:', error instanceof Error ? error.message : 'Unknown SMTP error')
        return res.status(502).json({ error: 'We could not deliver your message. Please try again later or email me directly.' })
      }

      return res.status(200).json({ success: true, message: 'Your message was delivered successfully.' })
    },
  )

  app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error)

    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Your submission is too large.' })
    }

    if (error instanceof SyntaxError && Object.hasOwn(error, 'body')) {
      return res.status(400).json({ error: 'Please submit a valid JSON request.' })
    }

    console.error('Unhandled contact API error:', error instanceof Error ? error.message : 'Unknown error')
    return res.status(500).json({ error: 'The contact service encountered an error. Please try again later.' })
  })

  return app
}
