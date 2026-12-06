import { useEffect, useState } from 'react'
import heroLaptop from '../../assets/portatil-neon.png'
import logo from '../../assets/logo.png'
import profilePhoto from '../../assets/foto.png'

const slides = [
  { src: heroLaptop, label: 'Portátil com tecnologias frontend', type: 'laptop' },
  { src: logo, label: 'Logótipo D de Danilson', type: 'logo' },
  { src: profilePhoto, label: 'Fotografia de Danilson Sanches', type: 'portrait' },
]

export default function HeroSlideshow() {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSlide = slides[activeIndex]

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [prefersReducedMotion])

  return (
    <div
      className="hero-slideshow"
      role="region"
      aria-label="Imagens do portefólio"
      aria-roledescription="carrossel"
    >
      <div className="slideshow-stage" aria-live="off">
        <div
          key={activeSlide.type}
          className={`carousel-slide carousel-slide-${activeSlide.type}`}
          role="img"
          aria-label={activeSlide.label}
        >
          <img className="slide-image" src={activeSlide.src} alt="" />
        </div>
      </div>
    </div>
  )
}
