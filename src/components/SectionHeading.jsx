import { Box, Typography } from '@mui/material'
import { colors } from '../theme'

export default function SectionHeading({ eyebrow, title, intro, id, dark = false }) {
  const headingColor = dark ? colors.cream : colors.plum

  return (
    <Box sx={{ maxWidth: 760, mb: { xs: 5, md: 7 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.75 }}>
        <Box sx={{ width: 28, height: 2, bgcolor: colors.gold, borderRadius: 2 }} />
        <Typography
          component="p"
          sx={{
            m: 0,
            color: dark ? colors.gold : colors.terracotta,
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
          }}
        >
          {eyebrow}
        </Typography>
      </Box>
      <Typography id={id} variant="h2" sx={{ color: headingColor, fontSize: { xs: '2.15rem', sm: '2.75rem', md: '3.4rem' } }}>
        {title}
      </Typography>
      {intro ? (
        <Typography
          sx={{
            mt: 2,
            maxWidth: 640,
            color: dark ? 'rgba(248, 243, 237, 0.76)' : 'text.secondary',
            fontSize: { xs: '1.02rem', md: '1.08rem' },
            lineHeight: 1.75,
          }}
        >
          {intro}
        </Typography>
      ) : null}
    </Box>
  )
}
