'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const services = [
    'Chiptuning Stage 1/2',
    'DPF',
    'EGR',
    'AdBlue',
    'Diagnoză Auto',
    'Altele'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Generate mailto link
      const subject = `Contact PRTuning - ${formData.service}`
      const body = `Nume: ${formData.name}\nEmail: ${formData.email}\nTelefon: ${formData.phone}\nServiciu: ${formData.service}\n\nMesaj:\n${formData.message}`
      const mailtoLink = `mailto:contact@prtuning.ro?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      
      window.location.href = mailtoLink
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-heading font-bold text-white mb-6">
        Trimite-ne un Mesaj
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-pr-neutral/80 mb-2">
              Nume *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white placeholder-pr-neutral/50 focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300"
              placeholder="Numele tău complet"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-pr-neutral/80 mb-2">
              Telefon *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white placeholder-pr-neutral/50 focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300"
              placeholder="Numărul tău de telefon"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-pr-neutral/80 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white placeholder-pr-neutral/50 focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300"
            placeholder="adresa.ta@email.com"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-pr-neutral/80 mb-2">
            Serviciu de interes
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300"
          >
            <option value="">Selectează un serviciu</option>
            {services.map((service) => (
              <option key={service} value={service} className="bg-pr-dark">
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-pr-neutral/80 mb-2">
            Mesaj *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            rows={5}
            className="w-full px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white placeholder-pr-neutral/50 focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300 resize-vertical"
            placeholder="Descrie nevoile tale sau întrebările pe care le ai..."
          />
        </div>

        {submitStatus === 'success' && (
          <div className="flex items-center space-x-2 text-pr-turquoise">
            <CheckCircle className="w-5 h-5" />
            <span>Mesajul a fost trimis cu succes!</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="flex items-center space-x-2 text-red-400">
            <AlertCircle className="w-5 h-5" />
            <span>A apărut o eroare. Te rugăm să încerci din nou.</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="turbine-spinner"></div>
              <span>Se trimite...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Trimite Mesajul</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}
