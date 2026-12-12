import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAudioSequence } from './hooks/useAudioSequence'
import WelcomeScreen from './components/WelcomeScreen'
import BirthdayCelebration from './components/BirthdayCelebration'
import CinematicSnake from './components/CinematicSnake'
import MemeReel from './components/MemeReel'
import FinalScene from './components/FinalScene'
import MusicPlayer from './components/MusicPlayer'
import ConfettiBackground from './components/ConfettiBackground'

export default function App() {
  const [scene, setScene] = useState('welcome')
  const audio = useAudioSequence()

  const handleStart = useCallback(() => {
    setScene('celebration')
    audio.start()
  }, [audio])

  // When "Las Mañanitas" ends, the audio hook auto-starts track 2.
  // Move to the memories scene as soon as track 1 begins.
  useEffect(() => {
    if (scene === 'celebration' && audio.current === 1) {
      setScene('memories')
      window.scrollTo({ top: 0 })
    }
  }, [scene, audio.current])

  // The final scene is reached at the end of the journey (snake -> memes ->
  // "Ver mensaje final"), not when the song ends, since tracks are previews.

  const scrollToMemes = useCallback(() => {
    document.getElementById('memes')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleRestart = useCallback(() => {
    audio.reset()
    window.scrollTo({ top: 0 })
    setScene('welcome')
  }, [audio])

  const showMusicPlayer = scene !== 'welcome'
  const confettiActive = scene === 'celebration' || scene === 'memories' || scene === 'final'

  return (
    <div className="min-h-screen bg-[#1a0b14] font-body text-pearl">
      <ConfettiBackground active={confettiActive} density={scene === 'memories' ? 0.35 : 1} />

      <AnimatePresence mode="wait">
        {scene === 'welcome' && <WelcomeScreen key="welcome" onStart={handleStart} />}
        {scene === 'celebration' && (
          <BirthdayCelebration
            key="celebration"
            audioError={audio.error}
            onDone={() => {
              // skip to track 2 if user wants to continue early
              audio.play(1)
              setScene('memories')
              window.scrollTo({ top: 0 })
            }}
          />
        )}
        {scene === 'memories' && (
          <div key="memories">
            <CinematicSnake onFinish={scrollToMemes} />
            <MemeReel onFinish={() => setScene('final')} />
          </div>
        )}
        {scene === 'final' && <FinalScene key="final" onRestart={handleRestart} />}
      </AnimatePresence>

      <MusicPlayer audio={audio} visible={showMusicPlayer} />
    </div>
  )
}
