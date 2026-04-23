import { useState } from 'react'

const experiences = [
  {
    company: 'HTC Global Services (American Family Insurance)',
    title: 'Senior Software Engineer',
    period: 'Aug 2024 - Present',
    bullets: [
      'Led migration to GKE, improving scalability by 60% and reducing management overhead',
      'Modernized services to Java 17, cutting server costs and improving performance',
      'Built a Business Rule Engine to accelerate insurance decision-making'
    ]
  },
  {
    company: 'KidEx Venture Private Limited',
    title: 'SDE-I',
    period: 'Feb 2022 - Jul 2024',
    bullets: [
      'Built multiple microservices (Spring Boot) and published annual championship leaderboard',
      'Implemented HTML->PNG->PDF pipeline to generate 10k+ certificates',
      'Used AWS ECS/EKS and RDS/DynamoDB for resilient deployments'
    ]
  },
  {
    company: 'Lentra',
    title: 'Software Developer',
    period: 'May 2021 - Feb 2022',
    bullets: [
      'Built REST services for loan origination, improving throughput',
      'Added observability with Spring Actuator and Prometheus'
    ]
  }
]

export default function Experience(){
  const [active, setActive] = useState(0)
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Career Journey</h2>

        <div className="tabs">
          <div className="tab-list" role="tablist" aria-label="Experience tabs">
            {experiences.map((e, idx) => (
              <button
                key={e.company}
                role="tab"
                aria-selected={active === idx}
                className={`tab ${active === idx ? 'active' : ''}`}
                onClick={() => setActive(idx)}
              >
                <div className="tab-title">{e.title}</div>
                <div className="tab-company">{e.company}</div>
              </button>
            ))}
          </div>

          <div className="tab-panel">
            <article className="exp">
              <h3>{experiences[active].title} — {experiences[active].company}</h3>
              <div className="muted">{experiences[active].period}</div>
              <ul>
                {experiences[active].bullets.map((b,i)=> <li key={i}>{b}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
