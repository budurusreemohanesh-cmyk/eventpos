// src/hooks/useConfetti.ts

import { useCallback } from 'react'
import confetti from 'canvas-confetti'

export const useConfetti = () => {
  const fire = useCallback(() => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D97706', '#15803D', '#0F172A', '#F59E0B', '#34D399', '#FFFFFF'],
      gravity: 1.2,
      scalar: 0.9,
    })
  }, [])

  return { fire }
}
