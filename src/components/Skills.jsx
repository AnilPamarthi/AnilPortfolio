import { Box, Container, Typography } from '@mui/material'
import { Code2, Database, Server } from 'lucide-react'
import { projectTechnologies, skillGroups } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

const groupIcons = [Code2, Server, Database]

export default function Skills() {
  return (
    <Box
      id="skills"
      component="section"
      aria-labelledby="skills-heading"
      sx={{ scrollMarginTop: '80px', py: { xs: 9, md: 13 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Tools I use to ship interfaces."
          intro="Frontend is the center of my work. Python, Django, and the data tools below are how I design APIs and keep applications connected."
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index]
            return (
            <Box
              key={group.title}
              sx={{
                p: { xs: 2.5, md: 3 },
                border: `1px solid ${colors.sand}`,
                borderRadius: 3,
                bgcolor: colors.card,
                boxShadow: '0 10px 28px rgba(48, 32, 43, 0.07)',
                transition: 'transform .2s ease, box-shadow .2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 16px 34px rgba(48, 32, 43, 0.13)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(166, 79, 72, 0.1)', color: colors.terracotta }}>
                  <Icon size={22} aria-hidden="true" />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', color: colors.terracotta }}>
                    {group.index}
                  </Typography>
                  <Typography variant="h3" sx={{ fontSize: '1.55rem' }}>
                    {group.title}
                  </Typography>
                </Box>
              </Box>
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {group.items.map(([name, note]) => (
                  <Box
                    component="li"
                    key={name}
                    sx={{
                      py: 1.2,
                      borderTop: `1px solid ${colors.sand}`,
                      transition: 'padding-left .2s ease, background-color .2s ease',
                      '&:hover': { pl: 0.75, bgcolor: 'rgba(166, 79, 72, 0.045)' },
                    }}
                  >
                    <Typography sx={{ fontWeight: 600, color: colors.plum }}>{name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {note}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            )
          })}
        </Box>
        <Typography sx={{ mt: 5, color: 'text.secondary', maxWidth: 760 }}>
          Also used in personal projects: {projectTechnologies.join(', ')}.
        </Typography>
      </Container>
    </Box>
  )
}
