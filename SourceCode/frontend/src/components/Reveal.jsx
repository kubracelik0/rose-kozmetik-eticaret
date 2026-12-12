import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

// Kaydırınca yumuşakça beliren kutu (IntersectionObserver + CSS)
export default function Reveal({ children, delay = 0, sx, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Box ref={ref} className="reveal" sx={{ transitionDelay: `${delay}ms`, ...sx }} {...rest}>
      {children}
    </Box>
  )
}
