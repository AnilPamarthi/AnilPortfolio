import { createTheme } from '@mui/material/styles'

export const colors = {
  plum: '#30202B',
  terracotta: '#A64F48',
  gold: '#D5AD76',
  sand: '#EAE0D5',
  cream: '#F8F3ED',
  charcoal: '#29252A',
  card: '#FFFCF8',
  muted: '#71666A',
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: colors.plum, contrastText: colors.cream },
    secondary: { main: colors.terracotta, contrastText: colors.cream },
    background: { default: colors.cream, paper: colors.card },
    text: { primary: colors.charcoal, secondary: colors.muted },
    divider: colors.sand,
  },
  typography: {
    fontFamily: '"Outfit", "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Fraunces", Georgia, serif',
      fontWeight: 560,
      letterSpacing: '-0.035em',
      lineHeight: 0.96,
      color: colors.plum,
    },
    h2: {
      fontFamily: '"Fraunces", Georgia, serif',
      fontWeight: 560,
      letterSpacing: '-0.03em',
      lineHeight: 1.08,
      color: colors.plum,
    },
    h3: {
      fontFamily: '"Fraunces", Georgia, serif',
      fontWeight: 560,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
      color: colors.plum,
    },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    body1: { fontSize: '1.05rem', lineHeight: 1.75 },
    body2: { lineHeight: 1.65 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth', colorScheme: 'light' },
        body: {
          backgroundColor: colors.cream,
          color: colors.charcoal,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 12,
          minHeight: 48,
          paddingInline: 20,
          boxShadow: 'none',
        },
        containedPrimary: {
          backgroundColor: colors.plum,
          color: colors.cream,
          '&:hover': {
            backgroundColor: colors.terracotta,
            color: colors.cream,
          },
        },
        outlined: {
          borderColor: colors.plum,
          color: colors.plum,
          borderWidth: 1.5,
          '&:hover': {
            borderWidth: 1.5,
            borderColor: colors.terracotta,
            backgroundColor: 'rgba(166, 79, 72, 0.07)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: colors.card,
            borderRadius: 12,
            '& fieldset': { borderColor: colors.sand },
            '&:hover fieldset': { borderColor: colors.plum },
            '&.Mui-focused fieldset': { borderColor: colors.terracotta, borderWidth: 1.5 },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: colors.plum },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 32,
          borderRadius: 999,
          fontWeight: 600,
          backgroundColor: 'transparent',
          border: `1px solid ${colors.sand}`,
          color: colors.plum,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundColor: colors.cream, color: colors.charcoal },
      },
    },
  },
})

export default theme
