import { Box, Container, Typography } from '@mui/material'
import { languages, softSkills } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

const focus = [
  ['Document drafting', 'Interfaces for preparing and managing business documents.'],
  ['Registration', 'Flows that carry users through registration processes.'],
  ['Payroll', 'Screens for payroll management inside the business platform.'],
  ['CA firm modules', 'Operations built for chartered accountant firm workflows.'],
]

export default function About() {
  return (
    <Box
      id="about"
      component="section"
      aria-labelledby="about-heading"
      sx={{ scrollMarginTop: '80px', bgcolor: colors.sand, py: { xs: 9, md: 13 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Interfaces for real business work."
          intro="Frontend developer with 1+ year of experience, including an internship at Tara First Fintechs Private Limited."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
            gap: { xs: 3, md: 7 },
          }}
        >
          <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: { xs: '1.45rem', md: '1.75rem' }, lineHeight: 1.35, color: colors.plum, fontWeight: 500 }}>
            I build responsive, scalable web applications and spend my time making business workflows feel clear on screen.
          </Typography>
          <Box>
            <Typography sx={{ color: 'text.primary', lineHeight: 1.8 }}>
              At TaraFirst I develop and maintain the interface for business document workflows and user management. That includes
              document drafting, registration, payroll, and CA firm operations. I connect those screens to REST APIs for fetching
              data, submitting forms, validating input, and reflecting updates as they happen.
            </Typography>
            <Typography sx={{ color: 'text.primary', lineHeight: 1.8, mt: 2 }}>
              I prefer reusable components, consistent Material UI, and layouts that stay understandable as a product grows. Python
              and Django are part of the same practice: REST API design, authentication, databases, and applications that hold up
              beyond a single screen.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {focus.map(([title, copy], index) => (
            <Box
              key={title}
              sx={{
                p: { xs: 2.5, md: 3 },
                minHeight: 160,
                border: `1px solid rgba(48, 32, 43, 0.12)`,
                borderRadius: 3,
                bgcolor: colors.card,
                boxShadow: '0 8px 24px rgba(48, 32, 43, 0.06)',
                transition: 'transform .2s ease, box-shadow .2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 14px 32px rgba(48, 32, 43, 0.12)',
                },
              }}
            >
              <Typography sx={{ color: colors.terracotta, fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em' }}>
                0{index + 1}
              </Typography>
              <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', color: colors.plum, fontSize: '1.3rem', mt: 1, mb: 0.75 }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {copy}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: colors.plum, mb: 1.5 }}>
            How I work
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {softSkills.map((item) => (
              <Box
                key={item}
                component="span"
                sx={{
                  px: 1.5,
                  py: 0.8,
                  border: `1px solid rgba(48, 32, 43, 0.12)`,
                  borderRadius: 99,
                  bgcolor: colors.card,
                  color: colors.muted,
                  fontSize: '0.9rem',
                }}
              >
                {item}
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 2, color: 'text.secondary' }}>Languages: {languages.join(' and ')}</Typography>
        </Box>
      </Container>
    </Box>
  )
}
