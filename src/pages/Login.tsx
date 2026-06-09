import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import { useMotionVariants } from '../lib/motion'

export default function Login() {
  const navigate = useNavigate()
  const { scaleIn } = useMotionVariants()
  const [email, setEmail] = useState('architect@gardendesign.com')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-container">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <Card level={2} className="p-8">
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-nav-bg text-text-inverse">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" />
              </svg>
            </span>
            <h1 className="font-headline text-headline-md">Garden Design</h1>
            <p className="text-body-md text-text-secondary">تسجيل الدخول إلى نظام إدارة الموارد</p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input
              label="البريد الإلكتروني"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
            <Input
              label="كلمة المرور"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              hint="٨ أحرف على الأقل"
              autoComplete="current-password"
              required
            />
            <Button type="submit" variant="primary" size="lg" className="w-full">
              تسجيل الدخول
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  )
}
