import { useCallback, useEffect, useRef, useState } from 'react'

const TRACKS = [
  { src: '/audio/mananitas.m4a', title: 'Las Mañanitas — Ariel Camacho' },
  { src: '/audio/hoy-es-mi-cumpleanos.m4a', title: 'Hoy es mi cumpleaños — Los Titanes de Durango' },
]

export function useAudioSequence() {
  const audiosRef = useRef([])
  const [current, setCurrent] = useState(-1) // -1 = idle
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [error, setError] = useState(null)
  const [endedTrack, setEndedTrack] = useState(null) // index of the track that just ended

  // Create audio elements once
  useEffect(() => {
    if (typeof Audio === 'undefined') return
    audiosRef.current = TRACKS.map(
      (t) => new Audio(t.src)
    )
    audiosRef.current.forEach((a) => {
      a.preload = 'auto'
      a.volume = 0.8
    })
    return () => {
      audiosRef.current.forEach((a) => {
        a.pause()
        a.src = ''
      })
      audiosRef.current = []
    }
  }, [])

  const play = useCallback(
    async (index) => {
      setError(null)
      const audio = audiosRef.current[index]
      if (!audio) return
      // Pause others so tracks never overlap
      audiosRef.current.forEach((a, i) => {
        if (i !== index) a.pause()
      })
      audio.volume = isMuted ? 0 : volume
      try {
        await audio.play()
        setCurrent(index)
        setIsPlaying(true)
        setEndedTrack(null)
      } catch (e) {
        setError('No se pudo reproducir la música. Intenta de nuevo.')
        setIsPlaying(false)
      }
    },
    [isMuted, volume]
  )

  const start = useCallback(() => {
    setEndedTrack(null)
    return play(0)
  }, [play])

  const pause = useCallback(() => {
    audiosRef.current[current]?.pause()
    setIsPlaying(false)
  }, [current])

  const resume = useCallback(() => {
    if (current < 0) return start()
    const audio = audiosRef.current[current]
    audio.volume = isMuted ? 0 : volume
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setError('No se pudo reanudar la música.'))
  }, [current, isMuted, volume, start])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else resume()
  }, [isPlaying, pause, resume])

  const toggleMute = useCallback(() => {
    setIsMuted((m) => {
      const next = !m
      audiosRef.current.forEach((a) => (a.volume = next ? 0 : volume))
      return next
    })
  }, [volume])

  const changeVolume = useCallback((v) => {
    const clamped = Math.min(1, Math.max(0, v))
    setVolume(clamped)
    if (!isMuted) audiosRef.current.forEach((a) => (a.volume = clamped))
  }, [isMuted])

  // Sequential playback: when a track ends, advance to the next
  useEffect(() => {
    const handlers = audiosRef.current.map((audio, index) => {
      const onEnded = () => {
        setIsPlaying(false)
        setEndedTrack(index)
        const next = index + 1
        const target = next < TRACKS.length ? next : index // last track loops
        // small gap, then play next track (or replay the last one)
        setTimeout(() => {
          const nextAudio = audiosRef.current[target]
          if (nextAudio) {
            try {
              nextAudio.currentTime = 0
            } catch {}
            nextAudio.volume = isMuted ? 0 : volume
            nextAudio
              .play()
              .then(() => {
                setCurrent(target)
                setIsPlaying(true)
                setEndedTrack(null)
              })
              .catch(() => setError('No se pudo reproducir la siguiente canción.'))
          }
        }, 900)
      }
      audio?.addEventListener('ended', onEnded)
      return { audio, onEnded }
    })
    return () => {
      handlers.forEach(({ audio, onEnded }) => audio?.removeEventListener('ended', onEnded))
    }
  }, [isMuted, volume])

  const reset = useCallback(() => {
    audiosRef.current.forEach((a) => {
      a.pause()
      try {
        a.currentTime = 0
      } catch {}
    })
    setCurrent(-1)
    setIsPlaying(false)
    setEndedTrack(null)
    setError(null)
  }, [])

  return {
    tracks: TRACKS,
    current,
    currentTrack: current >= 0 ? TRACKS[current] : null,
    isPlaying,
    isMuted,
    volume,
    error,
    endedTrack,
    start,
    play,
    pause,
    resume,
    togglePlay,
    toggleMute,
    changeVolume,
    reset,
  }
}
