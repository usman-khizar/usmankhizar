import type { Metadata } from 'next'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import RegisterForm from '@/components/forms/RegisterForm'
import { ogImages } from '@/lib/og'
import { whatsappLink, whatsappNumber } from '@/lib/registration'

const title = 'Register for Live Marketing Training'
const description = 'Register free for live classes in SEO, GoHighLevel, websites, AI automation, social media, or digital marketing with Usman Khizar.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { images: ogImages, title, description, url: 'https://usmankhizar.com/training/register', type: 'website' },
  alternates: { canonical: 'https://usmankhizar.com/training/register' },
}

const next = [
  { title: 'Register', body: 'Check your course and add your name, WhatsApp number, and email.' },
  { title: 'Press send on WhatsApp', body: 'It opens with your details filled in. Ask me anything there too.' },
  { title: 'Get the dates and fee', body: 'You hear them before they go public, then decide if you want to join.' },
]

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 64, backgroundColor: '#FAF8F4' }}>
        <div className="reg">
          <div className="reg-copy">
            <h1 className="section-title">Register for live training</h1>
            <p className="reg-lead">Real skills, practised on real projects, with someone to tell you what to fix.</p>
            <div className="reg-photo">
              <Image src="/usman-khizar-teaching.jpg" alt="Usman Khizar speaking into a microphone during a training session" width={1200} height={670} sizes="(max-width: 860px) 92vw, 560px" />
            </div>
            <p><strong>Registering is free.</strong> You pay nothing today, and you can say no once you see the dates and fee.</p>
            <ol>
              {next.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.body}</span></li>)}
            </ol>
            <p className="reg-contact">
              Question first? WhatsApp or text me:{' '}
              <a href={whatsappLink('Hi Usman, I have a question about your training.')} target="_blank" rel="noopener noreferrer">{whatsappNumber.label}</a>
            </p>
          </div>
          <RegisterForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
