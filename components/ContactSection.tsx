'use client'

import { useState } from 'react'
import { Mail, Phone, Send, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const ContactSection = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    window.open(`mailto:muhmmdanugrahh@gmail.com?subject=${subject}&body=${body}`)
    setFormData({ name: '', email: '', message: '' })
  }

  const channels = [
    {
      icon: Mail,
      label: 'Email',
      value: 'muhmmdanugrahh@gmail.com',
      href: 'mailto:muhmmdanugrahh@gmail.com',
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+62 852-9989-9127',
      href: 'https://wa.me/6285299899127',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/muhmmdanugrah',
      href: 'https://www.linkedin.com/in/muhmmdanugrah',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/nugecakep',
      href: 'https://github.com/nugecakep',
    },
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
            {t('06 / Contact', '06 / Kontak')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            {t("Let's Connect", 'Mari Terhubung')}
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          {/* Direct Channels */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="block"
              >
                <SpatialCard className="p-4 flex items-center justify-between gap-3 group" tiltStrength={3}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white shrink-0">
                      <ch.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-zinc-500">{ch.label}</div>
                      <div className="text-xs sm:text-sm text-zinc-200 truncate group-hover:text-white">
                        {ch.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white shrink-0 transition-colors" />
                </SpatialCard>
              </a>
            ))}
          </div>

          {/* Minimal Message Form */}
          <div className="lg:col-span-7">
            <SpatialCard className="p-6" tiltStrength={2}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder={t('Your name', 'Nama Anda')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:border-white/35 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t('Email address', 'Alamat email')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:border-white/35 focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder={t(
                    'Brief message about a role, project, or collaboration...',
                    'Pesan singkat mengenai lowongan, proyek, atau kolaborasi...'
                  )}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder-zinc-500 focus:border-white/35 focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white text-black text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('Send Message', 'Kirim Pesan')}</span>
                </button>
              </form>
            </SpatialCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
