import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Portfolio from '../components/Portfolio'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ChatBot from '../components/ChatBot'

export default function Home() {
  return (
    <div className="page">
      <Head>
        <title>Jatin Sharma — Senior Software Engineer</title>
        <meta name="description" content="Jatin Sharma — Backend Engineer with 6+ years building scalable enterprise systems. Java, Spring Boot, Kubernetes, AWS." />
        <meta property="og:title" content="Jatin Sharma — Senior Software Engineer" />
        <meta property="og:description" content="Backend Engineer with 6+ years building scalable enterprise systems. Java, Spring Boot, Kubernetes, AWS." />
        <meta property="og:image" content="/photo.svg" />
      </Head>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}
