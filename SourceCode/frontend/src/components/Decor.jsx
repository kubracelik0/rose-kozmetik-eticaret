import { Box } from '@mui/material'

// Oyuncu süslemeler: 4 köşeli yıldız, hilal ve damalı şerit (hepsi dekoratif, ekran okuyucudan gizli)

export function Sparkle({ size = 22, color = 'var(--fuchsia)', delay = 0, sx }) {
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden className="twinkle"
      sx={{ width: size, height: size, flexShrink: 0, animationDelay: `${delay}s`, ...sx }}>
      <path d="M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12 7.4-1.4 11.1-5.6 12-12z" fill={color} />
    </Box>
  )
}

export function Moon({ size = 22, color = 'var(--fuchsia)', delay = 0, sx }) {
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden className="twinkle"
      sx={{ width: size, height: size, flexShrink: 0, animationDelay: `${delay}s`, ...sx }}>
      <path d="M15.5 2.5A10 10 0 1 0 21.5 17 8 8 0 0 1 15.5 2.5z" fill={color} />
    </Box>
  )
}

// Fuşya-beyaz dama şerit
export function Checker({ size = 14, rows = 2, sx }) {
  return <Box aria-hidden className="checker" sx={{ '--sq': `${size}px`, height: size * rows, width: '100%', ...sx }} />
}
