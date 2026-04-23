import { useRouter } from 'next/router'
import Link from 'next/link'

const projects = [
  {slug:'digital-certificates', title: 'Digital Certificates Pipeline', summary: 'HTML → PNG → PDF pipeline processing 10k+ records', details: 'Built a robust pipeline to convert dynamic HTML into PNG and PDF at scale, processing 10k+ certificates with reliable mapping and error handling.'},
  {slug:'business-rule-engine', title: 'Business Rule Engine', summary: 'SOA-based rule engine for insurance decision automation', details: 'SOA implementation of a rules engine to accelerate claims and underwriting decisions; integrates with legacy systems via adapters.'},
  {slug:'microservices-aws', title: 'Microservices on AWS', summary: 'Containerized microservices with ECS/EKS and RDS', details: 'Containerized services deployed to ECS/EKS with CI/CD, autoscaling, and observability through Prometheus.'}
]

export default function ProjectPage({project}){
  const router = useRouter()
  if (router.isFallback) return <div className="container">Loading…</div>
  if (!project) return <div className="container">Project not found</div>
  return (
    <div className="container">
      <Link href="/" className="link">← Back</Link>
      <h1>{project.title}</h1>
      <p className="muted">{project.summary}</p>
      <div className="card">
        <h3>Overview</h3>
        <p>{project.details}</p>
      </div>
    </div>
  )
}

export async function getStaticPaths(){
  const paths = projects.map(p => ({ params: { slug: p.slug } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }){
  const project = projects.find(p => p.slug === params.slug) || null
  return { props: { project } }
}
