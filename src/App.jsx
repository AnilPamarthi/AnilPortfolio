import { Box, ThemeProvider, CssBaseline } from '@mui/material'
import theme, { colors } from './theme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'absolute',
          left: 12,
          top: -48,
          zIndex: 2000,
          bgcolor: colors.card,
          color: colors.plum,
          px: 1.5,
          py: 1,
          borderRadius: 1,
          '&:focus': { top: 12 },
        }}
      >
        Skip to content
      </Box>
      <Navbar />
      <Box component="main" id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </Box>
      <Footer />
    </ThemeProvider>
  )
}
