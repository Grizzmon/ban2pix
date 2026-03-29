"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Lock, ArrowRight, Sparkles, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function VideoLandingPage() {
  const [showButton, setShowButton] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(10 * 60) // 10 minutes in seconds
  const [progress, setProgress] = useState(0)
  const router = useRouter()

  // Total video duration (10 minutes)
  const TOTAL_DURATION = 10 * 60 // 10 minutes in seconds
  // 70% of video (~7 minutes)
  const TRIGGER_TIME = Math.floor(TOTAL_DURATION * 0.7)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })

      setProgress((prev) => {
        const newProgress = prev + (100 / TOTAL_DURATION)
        return Math.min(newProgress, 100)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [TOTAL_DURATION])

  // Show button at 70% progress
  useEffect(() => {
    const elapsed = TOTAL_DURATION - timeRemaining
    if (elapsed >= TRIGGER_TIME && !hasTriggered) {
      setHasTriggered(true)
      setShowButton(true)
    }
  }, [timeRemaining, hasTriggered, TOTAL_DURATION, TRIGGER_TIME])

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleCTAClick = () => {
    router.push("/planos")
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden flex flex-col">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ff4d4d]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00ff88]/5 rounded-full blur-[150px]" />
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 md:mb-12">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00ff88] to-[#00aa55] flex items-center justify-center shadow-lg shadow-[#00ff88]/20">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-2xl font-bold text-white">Bank Pix</span>
        </div>

        {/* Hero text */}
        <div className="text-center mb-8 md:mb-12 max-w-3xl">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight text-balance">
            <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Aproveite essa oferta antes que o vídeo saia do ar
            </span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg">
            Assista até o final para desbloquear o acesso
          </p>
        </div>

        {/* Video container - Vertical style 9:16 */}
        <div className="w-full max-w-[500px] px-2">
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute -inset-2 md:-inset-4 bg-gradient-to-r from-[#ff4d4d]/20 via-[#ff8800]/15 to-[#ff4d4d]/20 rounded-2xl md:rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            
            {/* Video wrapper - Vertical aspect ratio */}
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden border border-[#333] bg-[#0f0f0f] shadow-2xl p-2 md:p-3">
              {/* VTURB PLAYER - IFRAME EMBED */}
              <div className="w-full relative" style={{ maxWidth: "420px", margin: "0 auto" }}>
                <div style={{ position: "relative", paddingTop: "177.78%" }}>
                  <iframe
                    src="https://scripts.converteai.net/6239d76c-8f31-4957-9a77-36adeacceec1/players/69c8c00896fd2c2d9b29fde1/v4/embed.html"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none",
                      borderRadius: "12px"
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  {/* Invisible overlay to prevent clicking/pausing */}
                  <div 
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      zIndex: 10,
                      cursor: "default"
                    }}
                  />
                </div>

                {/* Timer and Progress Bar */}
                <div className="mt-3 px-1">
                  {/* Progress bar */}
                  <div className="relative h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00ff88] to-[#00cc6a] rounded-full transition-all duration-1000 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00ff88] to-[#00cc6a] rounded-full opacity-50 blur-sm transition-all duration-1000 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  
                  {/* Timer display */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>Tempo restante</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#00ff88] font-mono font-bold text-lg">
                        {formatTime(timeRemaining)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative corners */}
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#00ff88] rounded-tl-lg" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#00ff88] rounded-tr-lg" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#00ff88] rounded-bl-lg" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#00ff88] rounded-br-lg" />
          </div>

          {/* Video instruction */}
          {!showButton && (
            <div className="flex items-center justify-center gap-2 mt-6 text-gray-500 text-sm">
              <Lock className="w-4 h-4" />
              <span>Continue assistindo para desbloquear a oferta especial</span>
            </div>
          )}
        </div>

        {/* CTA Button - appears after 70% video */}
        <div
          className={`mt-8 md:mt-12 transition-all duration-700 ${
            showButton
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8 pointer-events-none"
          }`}
        >
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="group relative h-14 md:h-16 px-8 md:px-12 text-base md:text-lg font-bold rounded-xl bg-gradient-to-r from-[#00ff88] to-[#00cc6a] hover:from-[#00cc6a] hover:to-[#00ff88] text-black shadow-xl shadow-[#00ff88]/30 transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2 transition-transform group-hover:rotate-12" />
            Quero obter Bank Pix agora
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative py-6 text-center">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} Bank Pix. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  )
}
