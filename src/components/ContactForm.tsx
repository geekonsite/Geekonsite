import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { useToast } from './Toast';

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
const FORM_ACCESS_KEY = import.meta.env.VITE_FORM_ACCESS_KEY || '';
const SUBMIT_COOLDOWN_MS = 10_000;

export const ContactForm: React.FC = () => {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    // Honeypot: silently accept but ignore bot submissions
    const honeypot = formEl.elements.namedItem('company') as HTMLInputElement | null;
    if (honeypot?.value) {
      setStatus('success');
      formEl.reset();
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    if (form.name.trim().length < 2 || !form.message.trim()) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    const lastSubmit = Number(localStorage.getItem('contact-last-submit') || 0);
    if (Date.now() - lastSubmit < SUBMIT_COOLDOWN_MS) {
      showToast(
        'error',
        t('contact.form.rateLimited', 'Please wait a moment before sending another message.')
      );
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }
      localStorage.setItem('contact-last-submit', String(Date.now()));
      setStatus('success');
      trackEvent('contact_form_submit', { page: 'home' });
      setForm({ name: '', email: '', message: '' });
      formEl.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.name', 'Your Name')}
        </label>
        <input
          id="contact-name"
          type="text"
          required
          minLength={2}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder={t('contact.form.namePlaceholder', 'John Doe')}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 text-gray-900 placeholder-gray-400"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.email', 'Your Email')}
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder={t('contact.form.emailPlaceholder', 'john@example.com')}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 text-gray-900 placeholder-gray-400"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
          {t('contact.form.message', 'Message')}
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t('contact.form.messagePlaceholder', 'Tell us how we can help you...')}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none"
        />
      </div>

      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {t('contact.form.submitting', 'Sending...')}
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            {t('contact.form.submit', 'Send Message')}
          </>
        )}
      </button>

      {status === 'success' && (
        <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 animate-fade-in">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium">
            {t('contact.form.success', "Thank you! Your message has been sent. We'll get back to you shortly.")}
          </span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 animate-fade-in">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium">
            {t('contact.form.error', 'Something went wrong. Please try again or email us directly.')}
          </span>
        </div>
      )}
    </form>
  );
};
