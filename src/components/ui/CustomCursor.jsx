import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px) and (hover: hover)').matches
    if (!isDesktop) return

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0
    const speed = 0.18

    const handleMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      }
      const target = e.target
      setHovering(!!target.closest('a, button, .cursor-pointer, input, textarea'))
    }

    const animate = () => {
      ringX += (mouseX - ringX) * speed
      ringY += (mouseY - ringY) * speed
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMove)
    const raf = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden lg:block" />
      <div
        ref={ringRef}
        className="cursor-ring hidden lg:block"
        style={{
          width: hovering ? '54px' : '36px',
          height: hovering ? '54px' : '36px',
          background: hovering ? 'rgba(236,72,153,0.12)' : 'transparent',
        }}
      />
    </>
  )
}
