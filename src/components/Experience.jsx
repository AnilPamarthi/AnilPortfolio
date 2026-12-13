import { Box, Chip, Container, Typography } from '@mui/material'
import { experience } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <Box
      id="experience"
      component="section"
      aria-labelledby="experience-heading"
      sx={{ scrollMarginTop: '80px', bgcolor: colors.plum, py: { xs: 9, md: 13 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Where I have been building."
          intro="Frontend development for document workflows, payroll, registration, and CA firm operations at Tara First Fintechs."
          dark
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '220px minmax(0, 1fr)' },
            gap: { xs: 3, md: 5 },
            p: { xs: 2.5, sm: 3.5, md: 5 },
            border: `1px solid ${colors.sand}`,
            borderRadius: 4,
            bgcolor: colors.card,
            boxShadow: '0 18px 42px rgba(0, 0, 0, 0.16)',
          }}
        >
          <Box>
            <Typography sx={{ display: 'inline-flex', px: 1.5, py: 0.8, borderRadius: 99, bgcolor: colors.terracotta, color: colors.cream, fontWeight: 700, fontSize: '0.85rem' }}>
              {experience.dates}
            </Typography>
            <Typography sx={{ mt: 2, color: 'text.secondary', fontSize: '0.9rem' }}>
              Professional experience
            </Typography>
          </Box>
          <Box>
            <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
              {experience.role}
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 650, color: colors.terracotta }}>{experience.company}</Typography>
            <Typography sx={{ mt: 2.5, maxWidth: 680, fontSize: '1.08rem' }}>{experience.summary}</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
              {experience.technologies.map((technology) => (
                <Chip key={technology} label={technology} size="small" variant="outlined" />
              ))}
            </Box>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 3, p: 0 }}>
              {experience.contributions.map((item) => (
                <Box
                  component="li"
                  key={item}
                  sx={{
                    display: 'flex',
                    gap: 1.5,
                    py: 1.35,
                    borderTop: `1px solid ${colors.sand}`,
                  }}
                >
                  <Box sx={{ width: 8, height: 8, mt: '0.55rem', borderRadius: '50%', bgcolor: colors.gold, flexShrink: 0 }} />
                  <Typography>{item}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
