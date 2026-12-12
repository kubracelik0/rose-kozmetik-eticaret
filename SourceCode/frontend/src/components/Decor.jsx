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

// Footer'ın üst kısmındaki: kavisli, sticker gibi kenarlı "I'm just a girl" yazısı
export function GirlBand() {
  return (
    <Box component="section" aria-label="I'm just a girl" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 3, md: 4 }, pb: { xs: 3, md: 4 } }}>
      <Sparkle size={26} sx={{ position: 'absolute', top: { xs: 14, md: 36 }, left: { xs: '6%', md: '14%' } }} color="var(--fuchsia)" />
      <Sparkle size={18} delay={1.2} sx={{ position: 'absolute', bottom: { xs: 14, md: 40 }, right: { xs: '7%', md: '15%' } }} color="var(--fuchsia)" />
      <Moon size={20} delay={0.6} sx={{ position: 'absolute', top: { xs: 18, md: 44 }, right: { xs: '10%', md: '20%' }, display: { xs: 'none', sm: 'block' } }} color="var(--fuchsia)" />
      <Box component="svg" viewBox="0 0 1000 260" aria-hidden
        sx={{ display: 'block', mx: 'auto', width: '100%', maxWidth: 760, height: { xs: 100, sm: 140, md: 170 } }}>
        <defs>
          <path id="girl-arc" d="M 40 235 Q 500 -10 960 235" fill="none" />
          <filter id="girl-glow" x="-10%" y="-30%" width="120%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#F7B6D2" floodOpacity="0.9" />
          </filter>
        </defs>
        <text filter="url(#girl-glow)" fontFamily='"Bagel Fat One", sans-serif' fontSize="124" fill="var(--fuchsia)"
          stroke="#FFFFFF" strokeWidth="20" strokeLinejoin="round" style={{ paintOrder: 'stroke' }} textAnchor="middle">
          <textPath href="#girl-arc" startOffset="50%">I’m just a girl</textPath>
        </text>
      </Box>
    </Box>
  )
}

// Footer'ın üstünde, arkası şeffaf, sola doğru kayan "Made With Love" şeridi
export function LoveStrip({ text = '♥ Made With Love ♥', color = '#1A1A1A' }) {
  const items = Array.from({ length: 8 }, () => text)
  const row = [...items, ...items]
  return (
    <Box aria-label="Made with love" role="note" sx={{ overflow: 'hidden', borderTop: `1px solid ${color}80`, borderBottom: `1px solid ${color}80`, py: { xs: 2, md: 2.75 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', width: 'max-content', animation: 'marquee 40s linear infinite', '&:hover': { animationPlayState: 'paused' } }}>
        {row.map((t, i) => (
          <Box key={i} component="span" aria-hidden sx={{ color, fontWeight: 700, fontSize: { xs: 15, md: 18 }, lineHeight: 1, display: 'block', whiteSpace: 'nowrap', px: { xs: 4, md: 7 } }}>{t}</Box>
        ))}
      </Box>
    </Box>
  )
}
