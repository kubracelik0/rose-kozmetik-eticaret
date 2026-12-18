import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { Alert, Box, Button, Container, FormControlLabel, LinearProgress, Radio, RadioGroup, Skeleton, Stack, Typography } from '@mui/material'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { apiError } from '../utils/format'
import { SKIN_TYPES } from '../utils/skinTypes'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import ProductGrid from '../components/ProductGrid'
import { Moon, Sparkle } from '../components/Decor'
import { palette } from '../theme/theme'

// Her cevap bir cilt tipine 1 puan verir
const QUESTIONS = [
  {
    title: 'It’s an hour after washing your face. How does your skin feel?',
    options: [['Tight, like it shrank in the wash', 'DRY'], ['Already shiny, thanks for asking', 'OILY'], ['Shiny nose, dry cheeks', 'COMBINATION'], ['A bit red or itchy', 'SENSITIVE'], ['Totally comfy', 'NORMAL']],
  },
  {
    title: 'Selfie time at 3 pm! What does the camera see?',
    options: [['A glow on my forehead and nose only', 'COMBINATION'], ['Pretty much my morning face', 'NORMAL'], ['Some flaky patches', 'DRY'], ['Pink cheeks, and not from blush', 'SENSITIVE'], ['Disco ball realness', 'OILY']],
  },
  {
    title: 'You try a brand new cream. What happens next?',
    options: [['It tingles or stings a little', 'SENSITIVE'], ['My skin drinks it up in seconds', 'DRY'], ['It sits there and gets greasy', 'OILY'], ['Nothing dramatic, we’re good', 'NORMAL'], ['Cheeks love it, T-zone doesn’t', 'COMBINATION']],
  },
  {
    title: 'Let’s talk about pores.',
    options: [['I can barely see them', 'DRY'], ['They’re small and mind their own business', 'NORMAL'], ['Visible around my nose', 'COMBINATION'], ['Visible almost everywhere', 'OILY'], ['I notice redness more than pores', 'SENSITIVE']],
  },
  {
    title: 'Cold, windy winter day. Your skin says…',
    options: [['“Ouch!” and turns red', 'SENSITIVE'], ['“Finally, less shine!”', 'OILY'], ['“Cream. Now. Please.”', 'DRY'], ['“Help the cheeks, forget the nose”', 'COMBINATION'], ['“No big deal”', 'NORMAL']],
  },
  {
    title: 'Last one! What’s your biggest skin wish?',
    options: [['Keep things just as they are', 'NORMAL'], ['Balance, please', 'COMBINATION'], ['Calm and no surprises', 'SENSITIVE'], ['Less shine', 'OILY'], ['More bounce and moisture', 'DRY']],
  },
]

// En çok puan alan tip; eşitlikte listede önce gelen (daha özenli bakım isteyen) kazanır
const TIE_ORDER = ['SENSITIVE', 'COMBINATION', 'DRY', 'OILY', 'NORMAL']
function scoreQuiz(answers) {
  const points = Object.fromEntries(TIE_ORDER.map((t) => [t, 0]))
  answers.forEach((optionIndex, q) => { points[QUESTIONS[q].options[optionIndex][1]] += 1 })
  return TIE_ORDER.reduce((best, t) => (points[t] > points[best] ? t : best), TIE_ORDER[0])
}

function Intro({ onStart, savedType, onSeeSaved }) {
  return (
    <Box sx={{ textAlign: 'center' }} className="fade-up">
      <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.2rem', md: '1.5rem' } }}>The 1-minute glow test</Typography>
      <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, color: 'var(--fuchsia)', textShadow: '0 3px 0 var(--c-sticker)', my: 2 }}>Find your skin type</Typography>
      <Typography sx={{ maxWidth: 460, mx: 'auto', mb: 4, fontSize: '1.08rem' }}>
        Six quick questions, zero wrong answers. We’ll tell you what your skin is asking for and pick the products that match.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ justifyContent: 'center', alignItems: 'center' }}>
        <Button variant="contained" size="large" onClick={onStart}>{savedType ? 'Take it again' : 'Start the quiz ✦'}</Button>
        {savedType && <Button variant="outlined" size="large" onClick={onSeeSaved}>See my {SKIN_TYPES[savedType].label.toLowerCase()} skin picks</Button>}
      </Stack>
    </Box>
  )
}

function Question({ index, answer, onAnswer, onBack, onNext }) {
  const q = QUESTIONS[index]
  const last = index === QUESTIONS.length - 1
  return (
    <Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }} aria-live="polite">Question {index + 1} of {QUESTIONS.length}</Typography>
        <Sparkle size={18} />
      </Stack>
      <LinearProgress variant="determinate" value={((index + 1) / QUESTIONS.length) * 100} aria-label="Quiz progress"
        sx={{ height: 10, borderRadius: 999, mb: 4, bgcolor: palette.pink, '& .MuiLinearProgress-bar': { bgcolor: 'var(--fuchsia)', borderRadius: 999 } }} />
      <Box key={index} className="fade-in">
        <Typography id="quiz-question" variant="h2" component="h1" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, color: 'var(--fuchsia)', mb: 3 }}>{q.title}</Typography>
        <RadioGroup aria-labelledby="quiz-question" value={answer ?? ''} onChange={(e) => onAnswer(Number(e.target.value))}>
          <Stack spacing={1.25}>
            {q.options.map(([label], i) => {
              const on = answer === i
              return (
                <FormControlLabel key={label} value={i} control={<Radio />} label={label}
                  sx={{ m: 0, px: 1.5, py: 0.75, borderRadius: 999, border: 1.5, borderColor: on ? 'var(--fuchsia)' : 'divider', bgcolor: on ? palette.pink : 'background.paper',
                    transition: 'background .2s, border-color .2s', '&:hover': { borderColor: 'var(--fuchsia)' }, '& .MuiFormControlLabel-label': { fontWeight: on ? 600 : 500 } }} />
              )
            })}
          </Stack>
        </RadioGroup>
      </Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between', mt: 4 }}>
        <Button color="inherit" onClick={onBack}>Back</Button>
        <Button variant="contained" onClick={onNext} disabled={answer == null}>{last ? 'See my result ✦' : 'Next'}</Button>
      </Stack>
    </Box>
  )
}

function Result({ type, onRetake }) {
  const { user } = useAuth()
  const info = SKIN_TYPES[type]
  const products = useApi(`/products/recommendations?skinType=${type}`)
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }} className="fade-in">
      <Box sx={{ position: 'relative', overflow: 'hidden', bgcolor: palette.pink, borderRadius: 6, px: { xs: 3, md: 7 }, py: { xs: 5, md: 6 }, textAlign: 'center' }}>
        <Sparkle size={30} sx={{ position: 'absolute', top: 28, left: { xs: 18, md: 60 } }} />
        <Moon size={24} delay={0.7} sx={{ position: 'absolute', top: 40, right: { xs: 18, md: 80 } }} />
        <Typography sx={{ fontSize: 48, lineHeight: 1 }} aria-hidden>{info.emoji}</Typography>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: '1.3rem', mt: 1 }}>Your skin type is</Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '4.2rem' }, color: 'var(--fuchsia)' }}>{info.label}</Typography>
        <Typography sx={{ maxWidth: 520, mx: 'auto', mt: 1.5, fontSize: '1.08rem' }}>{info.text}</Typography>
        <Stack component="ul" spacing={1} sx={{ listStyle: 'none', p: 0, mt: 3, mb: 4, alignItems: 'center' }}>
          {info.tips.map((t) => <Typography component="li" key={t}>✦ {t}</Typography>)}
        </Stack>
        <Button variant="contained" size="large" onClick={onRetake}>Retake quiz</Button>
        {!user && (
          <Typography variant="body2" sx={{ mt: 2 }}>
            <RouterLink to="/login" state={{ from: '/skin-quiz' }}>Sign in</RouterLink> before the quiz to save your result to your profile.
          </Typography>
        )}
      </Box>

      <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, color: 'var(--fuchsia)', mt: { xs: 6, md: 8 }, mb: 3 }}>Picked for {info.label.toLowerCase()} skin</Typography>
      {products.loading ? <Skeleton variant="rounded" height={300} /> : products.error ? (
        <Alert severity="error" action={<Button color="inherit" onClick={products.reload}>Try again</Button>}>{products.error}</Alert>
      ) : products.data.length === 0 ? (
        <Typography color="text.secondary">Nothing in stock for this skin type right now. <RouterLink to="/products">Browse the shop</RouterLink> instead.</Typography>
      ) : <ProductGrid products={products.data} />}
    </Container>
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
    <Box sx={{ position: 'relative', overflow: 'hidden', background: `radial-gradient(ellipse at 50% 40%, ${palette.paper} 0%, ${palette.blush} 60%, ${palette.pink} 100%)` }}>
      <Sparkle size={30} sx={{ position: 'absolute', top: 50, left: '10%', display: { xs: 'none', md: 'block' } }} />
      <Moon size={26} delay={0.8} sx={{ position: 'absolute', top: 90, right: '12%', display: { xs: 'none', md: 'block' } }} />
      <Sparkle size={20} delay={1.5} sx={{ position: 'absolute', bottom: 70, right: '18%', display: { xs: 'none', md: 'block' } }} />
      <Container maxWidth="sm" sx={{ position: 'relative', minHeight: { md: 620 }, py: { xs: 5, md: 8 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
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
