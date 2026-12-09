import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

export default function VideoModal({ src, title, onClose }) {
  const videoRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    videoRef.current?.play().catch(() => {})
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo video`}
      className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-4xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute bottom-full right-0 mb-2 p-1 text-white"
        >
          <X size={32} />
        </button>
        {failed ? (
          <div className="grid aspect-video w-full place-items-center rounded-lg border-2 border-white bg-black p-6 text-center text-white">
            This video could not be loaded. Please check that the file exists in public/videos/.
          </div>
        ) : (
          <video
            ref={videoRef}
            src={src}
            controls
            muted
            autoPlay
            playsInline
            preload="auto"
            onError={() => setFailed(true)}
            /* 16:9 box until the video's own size is known, so the popup is never a thin strip */
            style={{ aspectRatio: 'auto 16 / 9' }}
            className="max-h-[80vh] min-h-[200px] w-full rounded-lg border-2 border-white bg-black object-contain"
          />
        )}
      </div>
    </div>
  )
}
