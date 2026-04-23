export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div>© {new Date().getFullYear()} Jatin Sharma</div>
        <div className="muted">Built with Next.js · Designed for enterprise-grade presentation</div>
      </div>
    </footer>
  )
}
