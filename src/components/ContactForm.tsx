import { useState, type FormEvent } from 'react';
import { SITE } from '../data/profile';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Research collaboration');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const formData = new FormData(event.currentTarget);
    formData.set('subject', `[Website inquiry] ${topic} — ${name.trim() || 'Visitor'}`);
    formData.set('from_name', 'Dr. Akbar Karimi Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(
          result.message || 'Unable to send your message right now. Please try emailing directly.',
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending your message. Please try again or email directly.',
      );
    }
  };

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
      className="rounded border border-white/14 bg-[#16263B] p-6 sm:p-7 space-y-4"
      aria-label="Send an inquiry"
    >
      <input type="hidden" name="access_key" value={SITE.web3FormsAccessKey} />
      <input type="hidden" name="from_name" value="Dr. Akbar Karimi Website" />
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block font-data text-xs tracking-wide text-[#B8C7D6] mb-1.5">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-[4px] border border-white/18 bg-[#0F1C2E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7A8DA1] focus:border-[#5CC4C9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block font-data text-xs tracking-wide text-[#B8C7D6] mb-1.5">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organisation.com"
            className="w-full rounded-[4px] border border-white/18 bg-[#0F1C2E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7A8DA1] focus:border-[#5CC4C9] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="block font-data text-xs tracking-wide text-[#B8C7D6] mb-1.5">
          Subject
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-[4px] border border-white/18 bg-[#0F1C2E] px-3.5 py-2.5 text-sm text-white focus:border-[#5CC4C9] focus:outline-none"
        >
          <option value="Research collaboration">Research collaboration</option>
          <option value="Technical advisory">Technical advisory</option>
          <option value="Partnership or board matter">Partnership or board matter</option>
          <option value="Academic engagement">Academic engagement</option>
          <option value="General inquiry">General inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-data text-xs tracking-wide text-[#B8C7D6] mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Brief outline of your project, research topic, or request."
          className="w-full rounded-[4px] border border-white/18 bg-[#0F1C2E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7A8DA1] focus:border-[#5CC4C9] focus:outline-none resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="px-5 py-2.5 rounded-[4px] font-data text-sm font-semibold accent-bg hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
        >
          {status === 'submitting' ? 'Sending...' : 'Send message'}
        </button>
        <span className="font-data text-xs text-[#9FB1C3]">
          Or email{' '}
          <a href={`mailto:${SITE.email}`} className="underline hover:text-white">
            {SITE.email}
          </a>
        </span>
      </div>

      {status === 'success' && (
        <p
          role="status"
          className="text-sm text-[#D7F4F5] pt-3 border-t border-white/12"
        >
          Message sent successfully. Thank you for reaching out — Dr. Karimi will respond in due course.
        </p>
      )}

      {status === 'error' && (
        <p
          role="alert"
          className="text-sm text-[#F4C8A8] pt-3 border-t border-white/12"
        >
          {errorMessage}{' '}
          <a href={`mailto:${SITE.email}`} className="underline text-white">
            {SITE.email}
          </a>
        </p>
      )}
    </form>
  );
}
