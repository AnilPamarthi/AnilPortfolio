import { useState } from 'react'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { ArrowRight, Download } from 'lucide-react'
import { profile, resume } from '../data'
import { colors } from '../theme'
import { scrollToSection } from '../scroll'

const facts = [
  ['1+ year', 'Frontend experience'],
  ['B.Tech', 'CSE, Artificial Intelligence'],
  ['React.js', 'Material UI and JavaScript'],
]

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <Box
      id="home"
      component="section"
      aria-labelledby="hero-heading"
      sx={{
        scrollMarginTop: '80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minHeight: { md: '100vh' },
        pt: { xs: 13, md: 16 },
        pb: { xs: 8, md: 10 },
      }}
    >
      <Container maxWidth="lg" sx={{ width: '100%' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.12fr) minmax(260px, 0.88fr)' },
            gridTemplateAreas: {
              xs: '"intro" "photo" "body"',
              md: '"intro photo" "body photo"',
            },
            columnGap: { md: 7 },
            rowGap: { xs: 3.5, md: 2.5 },
            alignItems: 'center',
          }}
        >
          <Box className="rise" sx={{ gridArea: 'intro' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box sx={{ width: 28, height: 2, bgcolor: colors.gold }} />
              <Typography
                component="p"
                sx={{ m: 0, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: colors.terracotta }}
              >
                {profile.title}
              </Typography>
            </Box>
            <Typography id="hero-heading" variant="h1" sx={{ fontSize: { xs: '2.7rem', sm: '3.6rem', md: '5.15rem' } }}>
              {profile.first}
              <Box component="span" sx={{ display: 'block' }}>
                {profile.last}
              </Box>
            </Typography>
            <Typography sx={{ mt: 2, color: colors.plum, fontWeight: 600, fontSize: { xs: '1.05rem', md: '1.15rem' } }}>
              {profile.company}
            </Typography>
            <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>{profile.dates}</Typography>
          </Box>

          <Box className="rise rise-delay" sx={{ gridArea: 'photo', width: '100%', maxWidth: { xs: 380, md: 460 }, justifySelf: { xs: 'center', md: 'end' } }}>
            <Box sx={{ position: 'relative', pt: 1.5, pr: 1.5 }}>
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: '0 0 28px 28px',
                  bgcolor: colors.sand,
                  borderRadius: { xs: '140px 140px 28px 28px', md: '210px 210px 32px 32px' },
                }}
              />
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  bgcolor: colors.gold,
                  top: 28,
                  right: 0,
                  zIndex: 0,
                }}
              />
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  p: 1,
                  bgcolor: colors.card,
                  border: `1px solid ${colors.sand}`,
                  borderRadius: { xs: '132px 132px 24px 24px', md: '198px 198px 28px 28px' },
                  boxShadow: '0 22px 50px rgba(48, 32, 43, 0.12)',
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    aspectRatio: '3 / 4',
                    borderRadius: { xs: '120px 120px 18px 18px', md: '186px 186px 20px 20px' },
                    bgcolor: colors.sand,
                  }}
                >
                  {photoFailed ? (
                    <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', px: 3, textAlign: 'center' }}>
                      <Box>
                        <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '3rem', color: colors.plum }}>AK</Typography>
                        <Typography sx={{ color: 'text.secondary' }}>{profile.name}</Typography>
                      </Box>
                    </Box>
                  ) : (
                    <Box
                      component="img"
                      src={profile.photo}
                      alt="Portrait of Pamarthi Anil Kumar"
                      fetchPriority="high"
                      onError={() => setPhotoFailed(true)}
                      sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        maxWidth: 'none',
                        left: 0,
                        top: 0,
                        objectFit: 'cover',
                        objectPosition: 'center',
                      }}
                    />
                  )}
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 16, md: 22 },
                    bottom: { xs: 16, md: 22 },
                    bgcolor: colors.plum,
                    border: `1px solid ${colors.gold}`,
                    borderRadius: 3,
                    px: 1.75,
                    py: 1.15,
                    maxWidth: '78%',
                  }}
                >
                  <Typography sx={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, color: colors.gold }}>
                    Now
                  </Typography>
                  <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', color: colors.cream, fontWeight: 560, lineHeight: 1.25 }}>
                    {profile.role}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box className="rise" sx={{ gridArea: 'body', maxWidth: 560 }}>
            <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.16rem' }, lineHeight: 1.75, color: 'text.primary' }}>
              I build responsive, scalable interfaces with React.js, JavaScript, and Material UI. My work covers payroll,
              document drafting, registration, and CA firm workflows, connected to REST APIs with reusable components and
              careful validation.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ mt: 3.5 }} useFlexGap>
              <Button variant="contained" endIcon={<ArrowRight size={18} />} onClick={() => scrollToSection('projects')} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                View projects
              </Button>
              <Button variant="outlined" onClick={() => scrollToSection('contact')} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                Contact me
              </Button>
              <Button
                component="a"
                href={resume.href}
                download={resume.fileName}
                variant="outlined"
                startIcon={<Download size={16} />}
                sx={{ width: { xs: '100%', sm: 'auto' } }}
              >
                Download resume
              </Button>
            </Stack>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 2, sm: 3 }}
              sx={{ mt: 4, pt: 3, borderTop: `1px solid ${colors.sand}` }}
            >
              {facts.map(([value, label]) => (
                <Box key={value}>
                  <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', color: colors.plum, fontSize: '1.25rem', fontWeight: 560 }}>
                    {value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
