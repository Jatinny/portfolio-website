import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container">
        <motion.div className="hero-left" initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{duration:0.6}}>
          <h1>Jatin Sharma</h1>
          <p className="lede">Senior Software Engineer — Backend, Cloud & Architecture</p>
          <p className="meta">Hyderabad · Java · Spring Boot · Kubernetes · AWS</p>
          <div className="cta">
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn alt" href="/Profile.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
          </div>
        </motion.div>

        <motion.aside className="hero-right" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{duration:0.6}}>
          <div className="card hero-card">
            <img src="/photo.svg" alt="Jatin Sharma" className="avatar" />
            <h3>Summary</h3>
            <p>Backend Engineer with 6+ years building scalable enterprise systems. Experienced in cloud-native architecture, microservices, and performance optimization.</p>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
