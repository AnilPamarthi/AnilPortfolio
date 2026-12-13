import { useRef, useState } from 'react'
import { Alert, Box, Button, CircularProgress, Container, TextField, Typography } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { Mail, Phone, Send } from 'lucide-react'
import { profile } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

const initialForm = { name: '', email: '', subject: '', message: '', website: '' }
const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || 'http://localhost:3001/api/contact'

function validate(form) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const subject = form.subject.trim()
  const message = form.message.trim()

  if (name.length < 2 || name.length > 100) errors.name = 'Enter a name between 2 and 100 characters.'
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (subject.length < 2 || subject.length > 150) errors.subject = 'Enter a subject between 2 and 150 characters.'
  if (message.length < 10 || message.length > 5000) errors.message = 'Enter a message between 10 and 5,000 characters.'
  return errors
}

const cardSx = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  p: 2,
  border: '1px solid rgba(213, 173, 118, 0.3)',
  borderRadius: 2.5,
  bgcolor: 'rgba(248, 243, 237, 0.04)',
  color: colors.cream,
  textDecoration: 'none',
  transition: 'border-color .2s ease, transform .2s ease',
  '&:hover': {
    borderColor: colors.gold,
    bgcolor: 'rgba(248, 243, 237, 0.08)',
    transform: 'translateY(-2px)',
  },
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submissionLock = useRef(false)

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }))
    if (notice) setNotice(null)
  }

  const submit = async (event) => {
    event.preventDefault()
    if (submissionLock.current) return

    const nextErrors = validate(form)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    submissionLock.current = true
    setIsSubmitting(true)
    setNotice(null)

    try {
      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const payload = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(payload?.error || 'We could not deliver your message. Please try again later.')
      }
      if (payload?.success !== true) {
        throw new Error('The email service did not confirm delivery. Please try again later.')
      }

      setNotice({ severity: 'success', message: payload.message || 'Your message was delivered successfully.' })
      setForm(initialForm)
      setErrors({})
    } catch (error) {
      const message = error instanceof TypeError
        ? 'Could not connect to the email service. Please try again later or email me directly.'
        : error instanceof Error
          ? error.message
          : 'We could not deliver your message. Please try again later.'
      setNotice({ severity: 'error', message })
    } finally {
      submissionLock.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <Box id="contact" component="section" aria-labelledby="contact-heading" sx={{ scrollMarginTop: '80px', bgcolor: colors.cream, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Tell me about the role or the product."
          intro="Send me a note directly and I'll receive it by email."
        />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.85fr 1.15fr' }, gap: 2.5, alignItems: 'start' }}>
          <Box sx={{ p: { xs: 2.5, md: 3.5 }, border: `1px solid ${colors.plum}`, borderRadius: 3, bgcolor: colors.plum, boxShadow: '0 14px 34px rgba(48, 32, 43, 0.18)' }}>
            <Typography variant="h3" sx={{ fontSize: '1.8rem', color: colors.cream }}>Get in touch</Typography>
            <Typography sx={{ mt: 1, mb: 3, color: 'rgba(248, 243, 237, 0.76)', lineHeight: 1.7 }}>
              Use one of the contact options below to reach me.
            </Typography>
            <Box sx={{ display: 'grid', gap: 1.25 }}>
              <Box component="a" href={`mailto:${profile.email}`} sx={cardSx}>
                <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(213, 173, 118, 0.14)', color: colors.gold, flexShrink: 0 }}>
                  <Mail size={18} aria-hidden="true" />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" sx={{ color: 'rgba(248, 243, 237, 0.7)' }}>Email</Typography>
                  <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere', color: colors.cream }}>{profile.email}</Typography>
                </Box>
              </Box>
              <Box component="a" href={profile.phoneHref} sx={cardSx}>
                <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(213, 173, 118, 0.14)', color: colors.gold, flexShrink: 0 }}>
                  <Phone size={18} aria-hidden="true" />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: 'rgba(248, 243, 237, 0.7)' }}>Phone</Typography>
                  <Typography sx={{ fontWeight: 600, color: colors.cream }}>{profile.phone}</Typography>
                </Box>
              </Box>
              <Box component="a" href={profile.linkedin} target="_blank" rel="noreferrer" sx={cardSx}>
                <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(213, 173, 118, 0.14)', color: colors.gold, flexShrink: 0 }}>
                  <LinkedInIcon fontSize="small" aria-hidden="true" />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: 'rgba(248, 243, 237, 0.7)' }}>Professional profile</Typography>
                  <Typography sx={{ fontWeight: 600, color: colors.cream }}>LinkedIn</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box component="form" noValidate onSubmit={submit} sx={{ p: { xs: 2.5, md: 3.5 }, border: `1px solid ${colors.sand}`, borderRadius: 3, bgcolor: colors.card, boxShadow: '0 10px 28px rgba(48, 32, 43, 0.08)' }}>
            <Typography variant="h3" sx={{ fontSize: '1.8rem', mb: 1 }}>Write a message</Typography>
            <Typography sx={{ mb: 2.5, color: 'text.secondary' }}>Your message will be delivered to my email.</Typography>
            {notice ? (
              <Alert
                severity={notice.severity}
                role={notice.severity === 'error' ? 'alert' : 'status'}
                sx={{ mb: 2.5 }}
              >
                {notice.message}
              </Alert>
            ) : null}
            <Box
              aria-hidden="true"
              sx={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}
            >
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={update}
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <TextField id="name" name="name" label="Name" value={form.name} onChange={update} error={Boolean(errors.name)} helperText={errors.name || ' '} autoComplete="name" slotProps={{ htmlInput: { maxLength: 100 } }} disabled={isSubmitting} required />
              <TextField id="email" name="email" label="Email" type="email" value={form.email} onChange={update} error={Boolean(errors.email)} helperText={errors.email || ' '} autoComplete="email" slotProps={{ htmlInput: { maxLength: 254 } }} disabled={isSubmitting} required />
              <TextField id="subject" name="subject" label="Subject" value={form.subject} onChange={update} error={Boolean(errors.subject)} helperText={errors.subject || ' '} slotProps={{ htmlInput: { maxLength: 150 } }} disabled={isSubmitting} required />
              <TextField id="message" name="message" label="Message" value={form.message} onChange={update} error={Boolean(errors.message)} helperText={errors.message || ' '} multiline minRows={5} slotProps={{ htmlInput: { maxLength: 5000 } }} disabled={isSubmitting} required />
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : <Send size={17} />}
                sx={{ justifySelf: 'start', minWidth: 180 }}
              >
                {isSubmitting ? 'Sending…' : 'Send message'}
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
