import { useEffect, useRef, type PropsWithChildren } from 'react'

export function ScrollReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    element.classList.add('scroll-reveal')
    const bounds = element.getBoundingClientRect()
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      element.classList.add('is-visible')
      return
    }

    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.classList.add('is-visible')
      observer.unobserve(element)
    }, { rootMargin: '0px 0px -24px 0px', threshold: 0.12 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={elementRef} className={`scroll-reveal-target ${className}`}>{children}</div>
}
