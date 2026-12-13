import { Box, Container, Typography } from '@mui/material'
import { Award, GraduationCap } from 'lucide-react'
import { certificates, education } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <Box
      id="education"
      component="section"
      aria-labelledby="education-heading"
      sx={{ scrollMarginTop: '80px', bgcolor: colors.cream, py: { xs: 9, md: 13 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading id="education-heading" eyebrow="Education" title="Study, then the certificates that followed." />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
            gap: 2.5,
          }}
        >
          <Box sx={{ p: { xs: 2.5, md: 3.5 }, border: `1px solid ${colors.sand}`, borderRadius: 3, bgcolor: colors.sand, minHeight: 230 }}>
            <Box sx={{ width: 46, height: 46, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(166, 79, 72, 0.1)', color: colors.terracotta, mb: 2 }}>
              <GraduationCap size={23} aria-hidden="true" />
            </Box>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.terracotta }}>
              {education.dates}
            </Typography>
            <Typography variant="h3" sx={{ mt: 1, fontSize: { xs: '1.8rem', md: '2.2rem' }, maxWidth: 520 }}>
              {education.degree}
            </Typography>
            <Typography sx={{ mt: 1.5, fontWeight: 650, color: colors.plum }}>{education.focus}</Typography>
            <Typography sx={{ mt: 0.75, color: 'text.secondary' }}>{education.school}</Typography>
          </Box>
          <Box sx={{ p: { xs: 2.5, md: 3.5 }, border: `1px solid ${colors.sand}`, borderRadius: 3, bgcolor: colors.card }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
              <Award size={20} color={colors.terracotta} aria-hidden="true" />
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.terracotta }}>
              Certifications
              </Typography>
            </Box>
            {certificates.map((item) => (
              <Box key={item.name} sx={{ py: 2.25, borderTop: `1px solid ${colors.sand}` }}>
                <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '1.35rem', color: colors.plum, lineHeight: 1.25 }}>
                  {item.name}
                </Typography>
                <Typography sx={{ mt: 0.75, color: 'text.secondary' }}>{item.issuer}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
