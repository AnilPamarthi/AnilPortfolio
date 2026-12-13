import { Box, Chip, Container, Typography } from '@mui/material'
import { Brain, ShoppingBag } from 'lucide-react'
import { projects } from '../data'
import { colors } from '../theme'
import SectionHeading from './SectionHeading'

function ProjectCard({ project }) {
  const Icon = project.index === '01' ? ShoppingBag : Brain

  return (
    <Box
      component="article"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
        gap: { xs: 3, md: 6 },
        p: { xs: 2.5, sm: 3.5, md: 5 },
        border: `1px solid rgba(48, 32, 43, 0.12)`,
        borderRadius: 4,
        bgcolor: colors.card,
        boxShadow: '0 12px 32px rgba(48, 32, 43, 0.07)',
        transition: 'transform .2s ease, box-shadow .2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 18px 38px rgba(48, 32, 43, 0.14)',
        },
      }}
    >
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box sx={{ width: 48, height: 48, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'rgba(166, 79, 72, 0.1)', color: colors.terracotta }}>
            <Icon size={24} aria-hidden="true" />
          </Box>
          <Typography sx={{ color: colors.terracotta, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em' }}>
            PROJECT {project.index}
          </Typography>
        </Box>
        <Typography component="h3" variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, maxWidth: 480 }}>
          {project.title}
        </Typography>
        <Typography sx={{ mt: 1.25, color: colors.terracotta, fontWeight: 650 }}>{project.category}</Typography>
        <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: 500, lineHeight: 1.8 }}>
          {project.summary}
        </Typography>
        <Typography sx={{ mt: 3, mb: 1.25, color: colors.plum, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
          Technologies
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {project.stack.map((item) => (
            <Chip key={item} label={item} variant="outlined" size="small" />
          ))}
        </Box>
      </Box>

      <Box sx={{ alignSelf: 'center' }}>
        <Typography sx={{ color: colors.plum, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', mb: 1 }}>
          Highlights
        </Typography>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {project.contributions.map((item) => (
            <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5, py: 1.4, borderTop: `1px solid ${colors.sand}` }}>
              <Box sx={{ width: 8, height: 8, mt: '0.55rem', borderRadius: '50%', bgcolor: colors.gold, flexShrink: 0 }} />
              <Typography sx={{ lineHeight: 1.7 }}>{item}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default function Projects() {
  return (
    <Box id="projects" component="section" aria-labelledby="projects-heading" sx={{ scrollMarginTop: '80px', bgcolor: colors.sand, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Work I can walk through."
          intro="A multi-vendor commerce platform and a language detection system, both built as personal projects."
        />
        <Box sx={{ display: 'grid', gap: 3 }}>
          {projects.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}
        </Box>
      </Container>
    </Box>
  )
}
