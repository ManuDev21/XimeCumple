import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react'

export default function MusicPlayer({ audio, visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed bottom-4 left-1/2 z-50 w-[min(92vw,480px)] -translate-x-1/2"
        >
          <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
            <button
              onClick={audio.togglePlay}
              aria-label={audio.isPlaying ? 'Pausar música' : 'Reproducir música'}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-champagne text-white shadow-lg transition hover:scale-105"
            >
              {audio.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Music className="h-3.5 w-3.5 shrink-0 text-champagne" />
                <p className="truncate text-sm font-semibold text-pearl">
                  {audio.currentTrack?.title ?? 'Música'}
                </p>
                {audio.isPlaying && (
                  <span className="flex items-end gap-[3px]" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="eq-bar w-[3px] rounded-full bg-rose-300"
                        style={{ height: '12px', animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </span>
                )}
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={audio.isMuted ? 0 : audio.volume}
                onChange={(e) => audio.changeVolume(parseFloat(e.target.value))}
                className="mt-1.5 h-1 w-full cursor-pointer accent-rose-400"
                aria-label="Volumen"
              />
            </div>

            <button
              onClick={audio.toggleMute}
              aria-label={audio.isMuted ? 'Activar sonido' : 'Silenciar'}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-pearl/80 transition hover:bg-white/10"
            >
              {audio.isMuted || audio.volume === 0 ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
