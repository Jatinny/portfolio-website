import { useState } from 'react'

export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container">
        <div className="brand">Jatin Sharma</div>

        <button
          aria-label="Toggle navigation"
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <a href="#about">About</a>
          <a href="#experience">Career</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
