
import Link from 'next/link'

export default function Home(){
  return (
    <main style={{fontFamily:'system-ui, sans-serif', padding:24}}>
      <h1>AI Prediction Market — Quickstart</h1>
      <p>This quickstart is running! Try the DB demo page to confirm Prisma:</p>
      <ul>
        <li><Link href="/db-demo">DB Demo</Link></li>
        <li><Link href="/api/health">API Health</Link></li>
      </ul>
      <p style={{marginTop:24}}>Next steps: edit pages, connect your full project, or drop this into Vercel.</p>
    </main>
  )
}
