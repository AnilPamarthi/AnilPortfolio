import { Box, Container, IconButton, Stack, Typography } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { Mail, Phone } from 'lucide-react'
import { profile } from '../data'
import { colors } from '../theme'

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: colors.plum, borderTop: `2px solid ${colors.gold}`, py: { xs: 4, md: 5 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
        >
          <Box>
            <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', color: colors.cream, fontSize: '1.35rem' }}>
              {profile.name}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: 'rgba(248, 243, 237, 0.72)' }}>
              © {new Date().getFullYear()} {profile.name}. Frontend developer.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton component="a" href={`mailto:${profile.email}`} aria-label="Email Anil Kumar" sx={{ color: colors.cream, border: '1px solid rgba(248, 243, 237, 0.28)', '&:hover': { bgcolor: 'rgba(248, 243, 237, 0.1)' } }}>
              <Mail size={18} />
            </IconButton>
            <IconButton component="a" href={profile.phoneHref} aria-label="Call Anil Kumar" sx={{ color: colors.cream, border: '1px solid rgba(248, 243, 237, 0.28)', '&:hover': { bgcolor: 'rgba(248, 243, 237, 0.1)' } }}>
              <Phone size={18} />
            </IconButton>
            <IconButton component="a" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Anil Kumar on LinkedIn" sx={{ color: colors.cream, border: '1px solid rgba(248, 243, 237, 0.28)', '&:hover': { bgcolor: 'rgba(248, 243, 237, 0.1)' } }}>
              <LinkedInIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
