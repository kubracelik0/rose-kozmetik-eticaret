import { Fragment, useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { Alert, Box, Button, Chip, Container, FormControlLabel, Radio, RadioGroup, Skeleton, Stack, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { apiError } from '../utils/format'
import { SKIN_TYPES } from '../utils/skinTypes'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import ProductGrid from '../components/ProductGrid'
import { Sparkle } from '../components/Decor'
import { palette } from '../theme/theme'

// Her cevap: [metin, puan verdiği cilt tipi, emoji]
const QUESTIONS = [
  {
    title: 'It’s an hour after washing your face. How does your skin feel?',
    options: [['Tight, like it shrank in the wash', 'DRY', '🧺'], ['Already shiny, thanks for asking', 'OILY', '💡'], ['Shiny nose, dry cheeks', 'COMBINATION', '🌗'], ['A bit red or itchy', 'SENSITIVE', '🍓'], ['Totally comfy', 'NORMAL', '☁️']],
  },
  {
    title: 'Selfie time at 3 pm! What does the camera see?',
    options: [['A glow on my forehead and nose only', 'COMBINATION', '🔦'], ['Pretty much my morning face', 'NORMAL', '🌞'], ['Some flaky patches', 'DRY', '🍂'], ['Pink cheeks, and not from blush', 'SENSITIVE', '😳'], ['Disco ball realness', 'OILY', '🪩']],
  },
  {
    title: 'You try a brand new cream. What happens next?',
    options: [['It tingles or stings a little', 'SENSITIVE', '⚡'], ['My skin drinks it up in seconds', 'DRY', '🥤'], ['It sits there and gets greasy', 'OILY', '🧈'], ['Nothing dramatic, we’re good', 'NORMAL', '👍'], ['Cheeks love it, T-zone doesn’t', 'COMBINATION', '🤷‍♀️']],
  },
  {
    title: 'Let’s talk about pores.',
    options: [['I can barely see them', 'DRY', '🔍'], ['They’re small and mind their own business', 'NORMAL', '🤫'], ['Visible around my nose', 'COMBINATION', '👃'], ['Visible almost everywhere', 'OILY', '🌕'], ['I notice redness more than pores', 'SENSITIVE', '🌹']],
  },
  {
    title: 'Cold, windy winter day. Your skin says…',
    options: [['“Ouch!” and turns red', 'SENSITIVE', '🥶'], ['“Finally, less shine!”', 'OILY', '🎉'], ['“Cream. Now. Please.”', 'DRY', '🧴'], ['“Help the cheeks, forget the nose”', 'COMBINATION', '🧣'], ['“No big deal”', 'NORMAL', '😎']],
  },
  {
    title: 'Last one! What’s your biggest skin wish?',
    options: [['Keep things just as they are', 'NORMAL', '🧘‍♀️'], ['Balance, please', 'COMBINATION', '⚖️'], ['Calm and no surprises', 'SENSITIVE', '🕊️'], ['Less shine', 'OILY', '🌿'], ['More bounce and moisture', 'DRY', '💧']],
  },
]

// En çok puan alan tip; eşitlikte listede önce gelen (daha özenli bakım isteyen) kazanır
const TIE_ORDER = ['SENSITIVE', 'COMBINATION', 'DRY', 'OILY', 'NORMAL']
function scoreQuiz(answers) {
  const points = Object.fromEntries(TIE_ORDER.map((t) => [t, 0]))
  answers.forEach((optionIndex, q) => { points[QUESTIONS[q].options[optionIndex][1]] += 1 })
  return TIE_ORDER.reduce((best, t) => (points[t] > points[best] ? t : best), TIE_ORDER[0])
}

// Kareli defter zemini: testin tüm ekranlarında ortak
const gridPaper = {
  backgroundImage: `linear-gradient(${palette.glass} 1.5px, transparent 1.5px), linear-gradient(90deg, ${palette.glass} 1.5px, transparent 1.5px), linear-gradient(120deg, ${palette.lilac}, ${palette.baby})`,
  backgroundSize: '30px 30px, 30px 30px, 100% 100%',
}

// Sonuç ekranındaki fotoğraf kartı
function TypeCard({ type }) {
  const info = SKIN_TYPES[type]
  return (
    <Box sx={{ width: 230, bgcolor: 'background.paper', borderRadius: 2.5, p: 1.75, boxShadow: '0 10px 24px rgba(60,20,60,.18)', textAlign: 'center' }}>
      <Box aria-hidden sx={{ bgcolor: palette[info.color], borderRadius: 1.5, height: 190, display: 'grid', placeItems: 'center', fontSize: 84 }}>{info.emoji}</Box>
      <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: '1.5rem', pt: 1 }}>{info.label}</Typography>
    </Box>
  )
}

// Girişteki cilt tipleri: yalnızca yazı, her biri kendi fontu ve renginde (pastellerin okunur, koyu tonları)
const FRAUNCES = { fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '-0.02em' }
const PLAYFAIR = { fontFamily: 'var(--font-editorial)', fontWeight: 700, fontStyle: 'italic' }
const SCRIPT = { fontFamily: 'var(--font-script)' }
const TYPE_ROWS = [
  { shift: { xs: -24, md: -48 }, words: [['DRY', FRAUNCES, '#A87400', -4, 1.1], ['OILY', SCRIPT, '#23805C', 3, 1]] },
  { shift: 0, words: [['COMBINATION', PLAYFAIR, 'var(--fuchsia)', -2, 1.3]] },
  { shift: { xs: 8, md: 24 }, words: [['SENSITIVE', SCRIPT, '#8259CC', -3, 1], ['NORMAL', FRAUNCES, '#CF5230', 2, 1]] },
]

function SkinTypeWords() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: { xs: 1, md: 2.5 }, fontSize: { xs: '2.1rem', md: '2.6rem', lg: '3.3rem' } }}>
      {TYPE_ROWS.map(({ shift, words }) => (
        <Box key={words[0][0]} sx={{ position: 'relative', left: shift, display: 'flex', alignItems: 'center', gap: { xs: 1.5, md: 2.5 } }}>
          {words.map(([type, font, color, tilt, scale], i) => (
            <Fragment key={type}>
              {i > 0 && <Box component="span" aria-hidden sx={{ color: 'var(--fuchsia)', fontSize: '0.42em' }}>✦</Box>}
              <Box component="span" sx={{ ...font, color, fontSize: `${scale}em`, lineHeight: 1.35, whiteSpace: 'nowrap', transform: `rotate(${tilt}deg)` }}>{SKIN_TYPES[type].label}</Box>
            </Fragment>
          ))}
        </Box>
      ))}
    </Box>
  )
}

function Intro({ onStart, savedType, onSeeSaved }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 5, md: 6 }, alignItems: 'center' }}>
      <Box className="fade-up">
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: '1.5rem', color: 'var(--fuchsia)', mb: 1.5 }}>Skin Quiz ✦</Typography>
        <Typography component="span" sx={{ display: 'inline-block', bgcolor: palette.butter, fontWeight: 600, px: 1.5, py: 0.5, borderRadius: 1, transform: 'rotate(-2deg)' }}>6 questions · 1 minute</Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '3.9rem' }, my: 2 }}>What’s your skin type?</Typography>
        <Typography sx={{ maxWidth: 420, mb: 4, fontSize: '1.08rem' }}>
          Pick the answers that sound most like you. We’ll tell you what your skin is asking for and find the products that match.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          <Button variant="contained" size="large" onClick={onStart}>{savedType ? 'Take it again' : 'Start the quiz'}</Button>
          {savedType && <Button variant="outlined" size="large" onClick={onSeeSaved} sx={{ bgcolor: 'background.paper' }}>See my {SKIN_TYPES[savedType].label.toLowerCase()} skin picks</Button>}
        </Stack>
      </Box>
      <SkinTypeWords />
    </Box>
  )
}

const CARD_COLORS = ['butter', 'mint', 'peach', 'baby', 'pink', 'butter'] // her sorunun başlık rengi

// Cevaplanan sorular dolu, şu anki soru büyük nokta
function Dots({ index }) {
  return (
    <Stack direction="row" spacing={1} role="progressbar" aria-label="Quiz progress" aria-valuemin={1} aria-valuemax={QUESTIONS.length} aria-valuenow={index + 1} sx={{ alignItems: 'center' }}>
      {QUESTIONS.map((_, i) => (
        <Box key={i} sx={{ width: i === index ? 18 : 12, height: i === index ? 18 : 12, borderRadius: '50%', transition: 'all .3s',
          border: '2px solid var(--fuchsia)', bgcolor: i <= index ? 'var(--fuchsia)' : 'background.paper' }} />
      ))}
    </Stack>
  )
}

function Question({ index, answer, onAnswer, onBack, onNext }) {
  const q = QUESTIONS[index]
  const last = index === QUESTIONS.length - 1
  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', width: '100%', bgcolor: 'background.paper', borderRadius: 5, boxShadow: '0 14px 36px rgba(60,20,60,.16)', position: 'relative' }}>
      <Box aria-hidden sx={{ position: 'absolute', top: -20, left: { xs: 16, md: 36 }, bgcolor: 'var(--fuchsia-fill)', color: '#fff', fontFamily: 'var(--font-display)', fontSize: '1.25rem', px: 2, py: 0.75, borderRadius: 999, transform: 'rotate(-4deg)' }}>
        Q{index + 1}/{QUESTIONS.length}
      </Box>
      <Box sx={{ bgcolor: palette[CARD_COLORS[index]], borderRadius: 'inherit', borderBottomLeftRadius: 0, borderBottomRightRadius: 0, px: { xs: 2.5, md: 5 }, pt: 3, pb: 3, transition: 'background-color .3s' }}>
        <Stack sx={{ alignItems: 'flex-end', mb: 2 }}><Dots index={index} /></Stack>
        <Typography key={index} className="slide-in" id="quiz-question" variant="h2" component="h1" aria-live="polite" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, minHeight: { md: '2.2em' } }}>{q.title}</Typography>
      </Box>
      <Box sx={{ px: { xs: 2, md: 5 }, py: 3, overflow: 'hidden' }}>
        <RadioGroup key={index} className="slide-in" aria-labelledby="quiz-question" value={answer ?? ''} onChange={(e) => onAnswer(Number(e.target.value))}
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.25 }}>
          {q.options.map(([label, , emoji], i) => {
            const on = answer === i
            return (
              <FormControlLabel key={label} value={i} label={label}
                control={<Radio icon={<Box component="span" aria-hidden sx={{ fontSize: 26, lineHeight: 1 }}>{emoji}</Box>} checkedIcon={<CheckCircleIcon sx={{ fontSize: 26 }} />} />}
                sx={{ m: 0, px: 1, py: { xs: 0.25, sm: 1.25 }, borderRadius: 3, border: 2, borderColor: on ? 'var(--fuchsia)' : 'divider', bgcolor: on ? palette.pink : 'background.paper',
                  gridColumn: { sm: i === q.options.length - 1 ? '1 / -1' : 'auto' }, transition: 'background-color .2s, border-color .2s',
                  '&:hover': { borderColor: 'var(--fuchsia)' }, '&:focus-within': { borderColor: 'var(--fuchsia)' },
                  '& .MuiFormControlLabel-label': { fontWeight: on ? 600 : 500, lineHeight: 1.35 } }} />
            )
          })}
        </RadioGroup>
        <Stack direction="row" sx={{ justifyContent: 'space-between', mt: 3 }}>
          <Button color="inherit" onClick={onBack}>Back</Button>
          <Button variant="contained" onClick={onNext} disabled={answer == null}>{last ? 'See my result' : 'Next'}</Button>
        </Stack>
      </Box>
    </Box>
  )
}

function Result({ type, onRetake }) {
  const { user } = useAuth()
  const info = SKIN_TYPES[type]
  const products = useApi(`/products/recommendations?skinType=${type}`)
  return (
    <Box className="fill-main" sx={gridPaper}>
      <Box className="fade-in">
        <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '260px 1fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
          <Box sx={{ position: 'relative', justifySelf: 'center' }}>
            <Box sx={{ p: '6px', borderRadius: 4, background: `linear-gradient(135deg, var(--fuchsia), ${palette.butter}, ${palette.rose})`, transform: 'rotate(-5deg)' }}>
              <TypeCard type={type} />
            </Box>
            <Sparkle size={34} sx={{ position: 'absolute', top: -18, right: -14 }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 600 }}>Your skin type is</Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '4rem' }, color: 'var(--fuchsia)' }}>{info.label}</Typography>
            <Typography sx={{ maxWidth: 480, mt: 1.5, fontSize: '1.08rem' }}>{info.text}</Typography>
            <Stack component="ul" sx={{ listStyle: 'none', p: 0, mt: 2.5, mb: 3.5, gap: 1, alignItems: 'flex-start' }}>
              {info.tips.map((t) => (
                <Chip key={t} component="li" label={t} sx={{ bgcolor: 'background.paper', fontSize: '0.92rem', height: 'auto', py: 0.75, '& .MuiChip-label': { whiteSpace: 'normal' } }} />
              ))}
            </Stack>
            <Button variant="contained" size="large" onClick={onRetake}>Retake quiz</Button>
            {!user && (
              <Typography variant="body2" sx={{ mt: 2 }}>
                <RouterLink to="/login" state={{ from: '/skin-quiz' }}>Sign in</RouterLink> before the quiz to save your result to your profile.
              </Typography>
            )}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: { xs: 4, md: 7 } }}>
      <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, color: 'var(--fuchsia)', mt: { xs: 6, md: 8 }, mb: 3 }}>Picked for {info.label.toLowerCase()} skin</Typography>
      {products.loading ? <Skeleton variant="rounded" height={300} /> : products.error ? (
        <Alert severity="error" action={<Button color="inherit" onClick={products.reload}>Try again</Button>}>{products.error}</Alert>
      ) : products.data.length === 0 ? (
        <Typography color="text.secondary">Nothing in stock for this skin type right now. <RouterLink to="/products">Browse the shop</RouterLink> instead.</Typography>
      ) : <ProductGrid products={products.data} />}
      </Container>
    </Box>
  )
}

export default function SkinQuiz() {
  const { user, setSkinType } = useAuth()
  const notify = useNotify()
  const [params, setParams] = useSearchParams()
  const [step, setStep] = useState(-1) // -1: giriş ekranı
  const [answers, setAnswers] = useState([])

  // Sonuç adreste durur: ürün sayfasından geri gelince kaybolmaz
  const result = params.get('result')
  if (SKIN_TYPES[result]) {
    return <Result key={result} type={result} onRetake={() => { setAnswers([]); setStep(0); setParams({}); window.scrollTo(0, 0) }} />
  }

  const finish = async () => {
    const type = scoreQuiz(answers)
    setParams({ result: type })
    window.scrollTo(0, 0)
    if (!user) return
    try {
      await api.put('/users/me/skin-type', { skinType: type })
      setSkinType(type)
      notify('Saved to your profile 💗')
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  return (
    <Box className="fill-main" sx={{ ...gridPaper, overflow: 'hidden' }}>
      <Container maxWidth="lg" sx={{ minHeight: { md: 640 }, py: { xs: 5, md: 7 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {step < 0 ? (
          <Intro onStart={() => { setAnswers([]); setStep(0) }} savedType={user?.skinType} onSeeSaved={() => setParams({ result: user.skinType })} />
        ) : (
          <Question index={step} answer={answers[step]}
            onAnswer={(v) => setAnswers((a) => { const next = [...a]; next[step] = v; return next })}
            onBack={() => setStep((s) => s - 1)}
            onNext={() => (step === QUESTIONS.length - 1 ? finish() : setStep((s) => s + 1))} />
        )}
      </Container>
    </Box>
  )
}
