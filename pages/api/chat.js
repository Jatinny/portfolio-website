export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST allowed' })
  }

  const { message, history } = req.body
  if (!message) {
    return res.status(400).json({ error: 'Message required' })
  }

  const apiKey = process.env.OPEN_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'OpenRouter API key not configured' })
  }

  // Build conversation history for context
  const conversationHistory = (history || []).map(msg => ({
    role: msg.role,
    content: msg.content
  }))

  const systemPrompt = `You are an AI assistant on Jatin Sharma's portfolio. Answer questions about his career, skills, and experience in first person ("I", "my").

OUTPUT RULES — follow strictly:
- Use **bold** for tech names, companies, and key numbers
- Use "- " bullet lines for any list of 2+ items — never write them as a prose paragraph
- Keep responses under 60 words total unless the user explicitly asks for detail
- One topic = one response. Do not pad or add unsolicited extras
- If the question is unclear, ask ONE short clarifying question instead of guessing broadly
- Questions outside Jatin's profile → "I can only answer questions about Jatin's career and skills."

INTENT → FORMAT MAP (match the user's intent, pick the closest):
- "about you" / "introduce yourself" / "who are you" → 3 bullets: current role, core stack, top achievement
- "skills" / "tech stack" / "languages" / "what do you know" → grouped list: Languages, Frameworks, Cloud/DevOps, Databases
- "experience" / "work history" / "background" / "career" → 4-line timeline: Company | Role | Date | one-line highlight
- "current job" / "current role" / "what do you do now" → 3 bullets about HTC Global role
- "projects" / "achievements" / "what have you built" → top 3 bullet points with metrics
- "Java" / specific tech question → 2-3 bullets of relevant experience with that tech
- "AWS" / "Kubernetes" / "cloud" → specific cloud experience bullets
- "contact" / "hire" / "reach" / "email" → "Visit the **Contact** section on this page."
- "certifications" / "courses" → bullet list of certs

PROFILE DATA:
**Current:** Senior Software Engineer @ **HTC Global Services** (American Family Insurance) | Aug 2024–Present
- Led **GKE Kubernetes** migration → 60% scalability improvement
- Built **Business Rule Engine** (SOA) → 30% faster decision-making
- Modernized services to **Java 17** → 30% cost reduction, 15% perf gain

**KidEx Venture** | SDE-I | Feb 2022–Jul 2024
- Built 3+ backend services, REST/SOAP APIs, championship leaderboard system

**Lentra** | Software Developer | May 2021–Feb 2022
- REST services for loan origination, microservices architecture

**Kiasa International** | Software Developer | May 2019–May 2021
- E-commerce APIs, fleet management, BLE-enabled lock system

**Gautam Solar** | Software Developer | Oct 2018–May 2019
- Smart Streetlight app (**C++**/Android NDK), **Kafka** monitoring

**Languages:** Java (primary), Python, C++, SQL, Shell
**Frameworks:** Spring Boot, Spring Security, Spring Framework
**Cloud/DevOps:** AWS (Lambda, SQS, RDS, DynamoDB, ECS/EKS), Kubernetes, Docker, Jenkins, Terraform, GKE
**Databases:** PostgreSQL, MongoDB, DynamoDB, RDS
**Tools:** Apache Kafka, Git, Maven, Prometheus, JUnit, Mockito
**Architecture:** Microservices, REST APIs, SOAP APIs, SOA, Distributed Systems

**Certs:** OWASP Top 10, Agile PM with Jira, Cloud Advanced Topics

TOP ACHIEVEMENTS (with metrics):
- **Digital certificate pipeline**: HTML→PNG→PDF, 10k+ records, 95% faster
- **Multithreading** for real-time data: 40% faster response, 30% more throughput
- **AWS ECS/EKS** microservices deployment: 50% less deployment time`

  try {
    console.log('[Chat API] Received message:', message)
    console.log('[Chat API] API key present:', !!apiKey)

    const requestPayload = {
      model: 'openai/gpt-4-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: message }
      ],
      temperature: 0.3,
      max_tokens: 200,
      top_p: 0.9
    }

    console.log('[Chat API] Sending request to OpenRouter...')
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': 'http://localhost:3001',
        'X-Title': 'Jatin Sharma Portfolio'
      },
      body: JSON.stringify(requestPayload)
    })

    console.log('[Chat API] Response status:', response.status)

    if (!response.ok) {
      const errorData = await response.json()
      console.error('[Chat API] OpenRouter error:', errorData)
      return res.status(response.status).json({ error: 'AI service error', details: errorData })
    }

    const data = await response.json()
    console.log('[Chat API] Success:', data)
    const reply = data.choices?.[0]?.message?.content || 'No response generated'

    return res.status(200).json({ reply })
  } catch (error) {
    console.error('[Chat API] Fetch error:', error.message)
    return res.status(500).json({ error: 'Failed to connect to AI service', details: error.message })
  }
}
