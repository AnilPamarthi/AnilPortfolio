import { useEffect, useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { Download, Menu, X } from 'lucide-react'
import { navItems, resume } from '../data'
import { colors } from '../theme'
import { scrollToSection } from '../scroll'

const sectionIds = ['home', ...navItems.map((item) => item.id)]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-42% 0px -46% 0px', threshold: [0.05, 0.2, 0.45] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const go = (id) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'rgba(248, 243, 237, 0.94)',
          backdropFilter: 'blur(16px)',
          color: colors.charcoal,
          borderBottom: `1px solid ${scrolled ? colors.sand : 'transparent'}`,
          boxShadow: scrolled ? '0 10px 30px rgba(48, 32, 43, 0.08)' : 'none',
        }}
      >
        <Box sx={{ height: 3, bgcolor: colors.gold }} />
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 76 } }}>
            <Button
              onClick={() => go('home')}
              aria-label="Pamarthi Anil Kumar, go to top"
              sx={{ px: 0, minWidth: 0, color: colors.plum, gap: 1.1 }}
            >
              <Box sx={{ width: 11, height: 11, borderRadius: '3px', bgcolor: colors.terracotta }} />
              <Typography
                component="span"
                sx={{ fontFamily: '"Fraunces", Georgia, serif', fontWeight: 600, fontSize: '1.25rem', color: colors.plum }}
              >
                Anil Kumar
              </Typography>
            </Button>

            <Stack direction="row" spacing={0.25} sx={{ ml: 'auto', display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
              {navItems.map((item) => {
                const current = active === item.id
                return (
                  <Button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={current ? 'true' : undefined}
                    sx={{
                      color: colors.plum,
                      fontWeight: current ? 700 : 500,
                      px: 1.15,
                      minWidth: 0,
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 10,
                        right: 10,
                        bottom: 8,
                        height: 2,
                        borderRadius: 2,
                        bgcolor: colors.gold,
                        transform: current ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                        transition: 'transform .2s ease',
                      },
                      '&:hover::after': { transform: 'scaleX(1)' },
                    }}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </Stack>

            <Button
              component="a"
              href={resume.href}
              download={resume.fileName}
              variant="contained"
              startIcon={<Download size={16} strokeWidth={2.25} />}
              sx={{ ml: { xs: 'auto', md: 1.5 }, display: { xs: 'none', sm: 'inline-flex' }, minHeight: 42 }}
            >
              Resume
            </Button>
            <IconButton
              component="a"
              href={resume.href}
              download={resume.fileName}
              aria-label="Download resume"
              sx={{ display: { xs: 'inline-flex', sm: 'none' }, ml: 'auto', color: colors.plum }}
            >
              <Download size={20} />
            </IconButton>
            <IconButton
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: colors.plum }}
            >
              <Menu size={22} />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 'min(88vw, 320px)', p: 2.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontWeight: 600, color: colors.plum, fontSize: '1.3rem' }}>
              Menu
            </Typography>
            <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ color: colors.plum }}>
              <X size={20} />
            </IconButton>
          </Stack>
          <Divider sx={{ my: 2 }} />
          {navItems.map((item) => (
            <Button
              key={item.id}
              onClick={() => go(item.id)}
              aria-current={active === item.id ? 'true' : undefined}
              sx={{ justifyContent: 'flex-start', color: colors.plum, py: 1.35, fontSize: '1.05rem' }}
            >
              {item.label}
            </Button>
          ))}
          <Button
            component="a"
            href={resume.href}
            download={resume.fileName}
            variant="contained"
            startIcon={<Download size={16} />}
            sx={{ mt: 'auto' }}
          >
            Download resume
          </Button>
        </Box>
      </Drawer>
    </>
  )
}
