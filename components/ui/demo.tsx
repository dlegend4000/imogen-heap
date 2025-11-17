"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { MeshGradient, DotOrbit } from "@paper-design/shaders-react"
import { motion, AnimatePresence } from "framer-motion"

export default function DemoOne() {
  const router = useRouter()
  const [intensity, setIntensity] = useState(1.5)
  const [speed, setSpeed] = useState(1.0)
  const [isInteracting, setIsInteracting] = useState(false)
  const [activeEffect, setActiveEffect] = useState("mesh")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleEnter = () => {
    setIsTransitioning(true)
    // Wait for animation to complete before navigating
    setTimeout(() => {
      router.push("/sphere")
    }, 800)
  }

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {activeEffect === "mesh" && (
        <MeshGradient
          className="w-full h-full absolute inset-0"
          colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
          speed={speed}
        />
      )}

      {activeEffect === "dots" && (
        <div className="w-full h-full absolute inset-0 bg-black">
          <DotOrbit
            className="w-full h-full"
            colors={["#333333", "#1a1a1a"]}
            colorBack="#000000"
            speed={speed}
            size={intensity * 0.3}
          />
        </div>
      )}

      {activeEffect === "combined" && (
        <>
          <MeshGradient
            className="w-full h-full absolute inset-0"
            colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
            speed={speed * 0.5}
          />
          <div className="w-full h-full absolute inset-0 opacity-60">
            <DotOrbit
              className="w-full h-full"
              colors={["#333333", "#1a1a1a"]}
              colorBack="#000000"
              speed={speed * 1.5}
              size={intensity * 0.24}
            />
          </div>
        </>
      )}

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="absolute top-8 left-8 pointer-events-auto"></div>

        {/* Effect Controls */}
        <div className="absolute bottom-8 left-8 pointer-events-auto"></div>

        {/* Parameter Controls */}
        <div className="absolute bottom-8 right-8 pointer-events-auto space-y-4"></div>

        {/* Status indicator */}
        <div className="absolute top-8 right-8 pointer-events-auto"></div>
      </div>

      {/* Lighting overlay effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-32 h-32 bg-gray-800/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: `${3 / speed}s` }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/2 rounded-full blur-2xl animate-pulse"
          style={{ animationDuration: `${2 / speed}s`, animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-20 h-20 bg-gray-900/3 rounded-full blur-xl animate-pulse"
          style={{ animationDuration: `${4 / speed}s`, animationDelay: "0.5s" }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center font-mono text-white/40">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isTransitioning ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-4xl md:text-5xl lg:text-6xl">Mogen</div>
            <div className="mt-2 text-xl md:text-2xl lg:text-3xl">by Imogen Heap</div>
          </motion.div>
          <motion.button
            ref={buttonRef}
            onClick={handleEnter}
            className="pointer-events-auto mt-8 px-8 py-3 bg-white text-black rounded-md hover:bg-gray-100 transition-colors font-medium text-lg md:text-xl relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 1 }}
            animate={{ opacity: isTransitioning ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            enter
          </motion.button>
        </div>
      </div>

      {/* Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <>
            {/* Expanding Circle Animation */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 3, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)',
                borderRadius: '50%',
                width: '100vw',
                height: '100vw',
              }}
            />
            
            {/* Particle Effects */}
            {Array.from({ length: 20 }).map((_, i) => {
              const angle = (i / 20) * Math.PI * 2
              const distance = 400
              return (
                <motion.div
                  key={i}
                  initial={{
                    scale: 0,
                    x: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  animate={{
                    scale: [0, 1.5, 0],
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    opacity: [1, 0.8, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.02,
                    ease: "easeOut",
                  }}
                  className="fixed top-1/2 left-1/2 z-50 pointer-events-none"
                  style={{
                    width: '8px',
                    height: '8px',
                    background: 'white',
                    borderRadius: '50%',
                    boxShadow: '0 0 10px rgba(255,255,255,0.8)',
                  }}
                />
              )
            })}

            {/* Loading Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full mx-auto mb-4"
                />
                <p className="text-black/80 font-mono text-sm uppercase tracking-wider">
                  Entering...
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

