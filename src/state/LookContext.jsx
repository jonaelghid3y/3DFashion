import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { defaultLooks, selectItem } from '../data/wardrobe'

const LookContext = createContext(null)

export function LookProvider({ children }) {
  const [gender, setGender] = useState('women')
  const [looks, setLooks] = useState(defaultLooks)
  // Which part of the body the camera frames: 'full' or a slot id.
  const [focus, setFocus] = useState('full')
  // The slot whose options the atelier panel shows.
  const [activeSlot, setActiveSlot] = useState('outer')
  const [angle, setAngle] = useState('front')
  // Set from inside the canvas; returns a PNG data URL of the current frame.
  const captureRef = useRef(null)

  const select = useCallback(
    (slot, id) => setLooks((prev) => ({ ...prev, [gender]: selectItem(gender, prev[gender], slot, id) })),
    [gender],
  )

  const openSlot = useCallback((slot) => {
    setActiveSlot(slot)
    setFocus(slot)
  }, [])

  const reset = useCallback(() => {
    setLooks(defaultLooks())
    setFocus('full')
    setAngle('front')
  }, [])

  const value = useMemo(
    () => ({
      gender,
      setGender,
      look: looks[gender],
      select,
      focus,
      setFocus,
      activeSlot,
      openSlot,
      angle,
      setAngle,
      reset,
      captureRef,
    }),
    [gender, looks, select, focus, activeSlot, openSlot, angle, reset],
  )

  return <LookContext.Provider value={value}>{children}</LookContext.Provider>
}

export function useLook() {
  const context = useContext(LookContext)
  if (!context) throw new Error('useLook must be used inside <LookProvider>')
  return context
}
