import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

const projects = [
  {slug:'digital-certificates', title: 'Digital Certificates Pipeline', desc: 'HTML → PNG → PDF pipeline processing 10k+ records', details: 'Built a robust pipeline to convert dynamic HTML into PNG and PDF at scale, processing 10k+ certificates with reliable mapping and error handling.'},
  {slug:'business-rule-engine', title: 'Business Rule Engine', desc: 'SOA-based rule engine for insurance decision automation', details: 'SOA implementation of a rules engine to accelerate claims and underwriting decisions; integrates with legacy systems via adapters.'},
  {slug:'microservices-aws', title: 'Microservices on AWS', desc: 'Containerized microservices with ECS/EKS and RDS', details: 'Containerized services deployed to ECS/EKS with CI/CD, autoscaling, and observability through Prometheus.'}
]

export default function Portfolio(){
  const [index, setIndex] = useState(0)
  const startX = useRef(null)

  const prev = () => setIndex(i => (i - 1 + projects.length) % projects.length)
  const next = () => setIndex(i => (i + 1) % projects.length)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX }
  const onTouchMove = (e) => { if (!startX.current) return; const dx = e.touches[0].clientX - startX.current; if (Math.abs(dx) > 60) { if (dx < 0) next(); else prev(); startX.current = null } }
  const onTouchEnd = () => { startX.current = null }

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2>Selected Portfolio</h2>

        <div className="carousel" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
          <button className="carousel-btn prev" onClick={prev} aria-label="Previous project">◀</button>

          <div className="carousel-track">
            {projects.map((p, i) => (
              <div key={p.slug} className={`card project ${i === index ? 'active' : ''}`} aria-hidden={i !== index}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="muted">{p.details}</p>
                <Link href={`/projects/${p.slug}`} className="link">View details</Link>
              </div>
            ))}
          </div>

          <button className="carousel-btn next" onClick={next} aria-label="Next project">▶</button>

          <div className="indicators">
            {projects.map((_, i) => (
              <button key={i} className={`dot ${i === index ? 'on' : ''}`} onClick={() => setIndex(i)} aria-label={`Show project ${i+1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
