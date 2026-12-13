import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, test } from 'node:test'
import { createApp } from '../src/app.js'

const allowedOrigin = 'http://localhost:5173'
const app = createApp({ env: { FRONTEND_ORIGINS: allowedOrigin } })
let server
let apiUrl

before(async () => {
  server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  apiUrl = `http://127.0.0.1:${server.address().port}/api/contact`
})

after(async () => {
  server.close()
  await once(server, 'close')
})

async function submit(body, origin = allowedOrigin) {
  return fetch(apiUrl, {
    method: 'POST',
    headers: {
      Origin: origin,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
}

async function withApp(app, callback) {
  const localServer = app.listen(0, '127.0.0.1')
  await once(localServer, 'listening')
  const localUrl = `http://127.0.0.1:${localServer.address().port}/api/contact`

  try {
    return await callback(localUrl)
  } finally {
    const closed = once(localServer, 'close')
    localServer.close()
    await closed
  }
}

async function submitTo(url, body) {
  return fetch(url, {
    method: 'POST',
    headers: {
      Origin: allowedOrigin,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
}

test('rejects invalid fields before attempting email delivery', async () => {
  const response = await submit({ name: 'A', email: 'not-an-email', subject: '', message: 'short' })
  const payload = await response.json()

  assert.equal(response.status, 400)
  assert.match(payload.error, /check the form fields/i)
})

test('rejects a filled honeypot field', async () => {
  const response = await submit({
    name: 'Anil Kumar',
    email: 'visitor@example.com',
    subject: 'Portfolio question',
    message: 'I would like to know more about your work.',
    website: 'spam.example',
  })

  assert.equal(response.status, 400)
})

test('never reports success when Gmail credentials are not configured', async () => {
  const response = await submit({
    name: 'Visitor Name',
    email: 'visitor@example.com',
    subject: 'Portfolio question',
    message: 'I would like to know more about your work.',
  })
  const payload = await response.json()

  assert.equal(response.status, 503)
  assert.match(payload.error, /email service is not configured/i)
  assert.notEqual(payload.success, true)
})

test('rejects submissions from unapproved origins', async () => {
  const response = await submit({
    name: 'Visitor Name',
    email: 'visitor@example.com',
    subject: 'Portfolio question',
    message: 'I would like to know more about your work.',
  }, 'https://unapproved.example')

  assert.equal(response.status, 403)
})

test('limits repeated submissions from one client', async () => {
  const body = {
    name: 'Visitor Name',
    email: 'visitor@example.com',
    subject: 'Portfolio question',
    message: 'I would like to know more about your work.',
  }
  const responses = []

  for (let attempt = 0; attempt < 6; attempt += 1) {
    responses.push(await submit(body))
  }

  assert.equal(responses[5].status, 429)
})

test('returns success only after SMTP accepts the recipient and includes sanitized details', async () => {
  let sentMessage
  const appWithTransport = createApp({
    env: {
      FRONTEND_ORIGINS: allowedOrigin,
      EMAIL_USER: 'sender@gmail.com',
      EMAIL_APP_PASSWORD: 'test-only-password',
      RECEIVER_EMAIL: 'owner@example.com',
    },
    mailTransporter: {
      async sendMail(message) {
        sentMessage = message
        return { accepted: ['owner@example.com'], rejected: [] }
      },
    },
  })

  await withApp(appWithTransport, async (url) => {
    const response = await submitTo(url, {
      name: 'Jane\u0000 Smith',
      email: 'visitor@example.com',
      subject: 'Portfolio\u0000 question',
      message: 'Hello,\r\nI would like to discuss your work.',
    })
    const payload = await response.json()

    assert.equal(response.status, 200)
    assert.equal(payload.success, true)
  })

  assert.equal(sentMessage.to, 'owner@example.com')
  assert.deepEqual(sentMessage.replyTo, { name: 'Jane Smith', address: 'visitor@example.com' })
  assert.equal(sentMessage.subject, 'Portfolio enquiry: Portfolio question')
  assert.match(sentMessage.text, /Hello,\nI would like to discuss your work\./)
  assert.match(sentMessage.text, /Submitted: .+Asia\/Kolkata/)
  assert.match(sentMessage.text, /Submitted \(UTC\): \d{4}-\d{2}-\d{2}T/)
})

test('returns an error when SMTP delivery fails', async () => {
  const appWithFailedTransport = createApp({
    env: {
      FRONTEND_ORIGINS: allowedOrigin,
      EMAIL_USER: 'sender@gmail.com',
      EMAIL_APP_PASSWORD: 'test-only-password',
      RECEIVER_EMAIL: 'owner@example.com',
    },
    mailTransporter: {
      async sendMail() {
        throw new Error('SMTP unavailable')
      },
    },
  })

  await withApp(appWithFailedTransport, async (url) => {
    const response = await submitTo(url, {
      name: 'Visitor Name',
      email: 'visitor@example.com',
      subject: 'Portfolio question',
      message: 'I would like to know more about your work.',
    })
    const payload = await response.json()

    assert.equal(response.status, 502)
    assert.match(payload.error, /could not deliver/i)
    assert.notEqual(payload.success, true)
  })
})
