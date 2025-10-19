import React, { useEffect, useRef, useState } from 'react'

export default function App() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [showVideo, setShowVideo] = useState(false)
  const [muted, setMuted] = useState(true)        // start muted (we flip it on tap)
  const [needUnmutePrompt, setNeedUnmutePrompt] = useState(false)
  const [isPortrait, setIsPortrait] = useState(true) // auto-detected after metadata loads

  // Floating hearts
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const makeHeart = () => {
      const heart = document.createElement('span')
      heart.className = 'heart'
      const size = 8 + Math.random() * 18
      const left = Math.random() * 100
      const duration = 6 + Math.random() * 5
      const delay = Math.random() * 2
      heart.style.left = left + 'vw'
      heart.style.fontSize = size + 'px'
      heart.style.animationDuration = duration + 's'
      heart.style.animationDelay = delay + 's'
      container.appendChild(heart)
      heart.addEventListener('animationend', () => heart.remove())
    }
    for (let i = 0; i < 20; i++) makeHeart()
    const interval = setInterval(() => { for (let i = 0; i < 3; i++) makeHeart() }, 800)
    return () => clearInterval(interval)
  }, [])

  // Reveal + request unmuted playback on the user's tap
  const openGift = async () => {
    setShowVideo(true)
    requestAnimationFrame(async () => {
      const v = videoRef.current
      if (!v) return
      try {
        v.playsInline = true
        v.muted = false
        setMuted(false)
        await v.play()
        setNeedUnmutePrompt(false)
      } catch {
        setNeedUnmutePrompt(true)
      }
    })
  }

  // Fallback: explicit unmute
  const unmuteAndPlay = async () => {
    const v = videoRef.current
    if (!v) return
    try {
      v.muted = false
      setMuted(false)
      await v.play()
      setNeedUnmutePrompt(false)
    } catch {}
  }

  return (
    <div className="page">
      <div className="bg" />
      <div ref={containerRef} className="hearts-layer" aria-hidden="true" />

      <main className="content">
        <div className="card">
          <h1 className="title">20/10 :))))</h1>
          <p className="subtitle">hơi trễ, nhưng mà anh làm cái này cũng mất chút thời gian</p>

          {!showVideo ? (
            <button className="btn" onClick={openGift}>
              Con vợ ấn vô đây để mở 🎁
            </button>
          ) : (
            <div className={`video-wrap phone-frame ${isPortrait ? 'portrait' : 'landscape'}`}>
              <div className="video-box">
                <video
                  ref={videoRef}
                  poster="/poster.jpg"
                  controls
                  playsInline
                  autoPlay
                  preload="metadata"
                  onLoadedMetadata={() => {
                    const v = videoRef.current
                    if (v && v.videoWidth && v.videoHeight) {
                      setIsPortrait(v.videoHeight >= v.videoWidth)
                    }
                  }}
                >
                  <source src="/video2.mp4" type="video/mp4" />
                  Sorry, your browser doesn’t support HTML5 video.
                </video>

                {needUnmutePrompt && (
                  <button className="unmute" onClick={unmuteAndPlay} type="button">
                    🔊 Bật tiếng
                  </button>
                )}
              </div>
            </div>
          )}

          <p className="footer-note"> cô có 15p để xem trước khi tôi tắt =))))</p>
        </div>
      </main>
    </div>
  )
}
