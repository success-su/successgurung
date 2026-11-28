import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, InstagramIcon } from './icons';
import Reveal from './Reveal';

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/successgrg_/', Icon: InstagramIcon },
  { label: 'GitHub', href: 'https://github.com/success-su', Icon: GithubIcon },
  { label: 'Mail', href: 'mailto:successgrg.fit@gmail.com', Icon: Mail },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'fitness',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    try {
      const response = await fetch('https://formspree.io/f/xkjwavqq', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      });

      if (!response.ok) throw new Error('Form submission failed');

      setIsSent(true);
      setFormData({ name: '', email: '', type: 'fitness', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    } catch {
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">Get In Touch</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">Let&apos;s Work Together</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact info */}
          <Reveal as="div" className="lg:col-span-5 p-8 rounded-2xl glass-card text-left flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-(--ink-strong) mb-2">Let&apos;s Talk</h3>
                <p className="text-sm text-(--muted) leading-relaxed font-light">
                  Whether you want to audit your training routine, lose fat, build strength, or ship a
                  high-performance web app — let&apos;s collaborate.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <a
                    href="mailto:successgrg.fit@gmail.com"
                    className="w-10 h-10 rounded-xl border border-(--border) flex items-center justify-center text-(--ink) shrink-0 hover:opacity-70 transition-opacity"
                    aria-label="Email successgrg.fit@gmail.com"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <div>
                    <h4 className="text-xs text-(--muted) uppercase tracking-widest font-mono">Email Direct</h4>
                    <span className="text-sm text-(--ink-strong)">
                      successgrg.fit@gmail.com
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl border border-(--border) flex items-center justify-center text-(--ink) shrink-0"
                    aria-hidden="true"
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-(--muted) uppercase tracking-widest font-mono">Location</h4>
                    <span className="text-sm text-(--ink-strong)">Pokhara, Nepal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-(--border) mt-8">
              <h4 className="text-xs text-(--muted) uppercase tracking-widest font-mono mb-4">
                Connect Socially
              </h4>
              <div className="flex gap-4">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-(--border) flex items-center justify-center text-(--muted) hover:text-(--ink-strong) hover:border-(--border-strong) transition-all"
                    aria-label={`${label} profile (opens in a new tab)`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          {/* Right: Form */}
          <Reveal
            as="div"
            delay={1}
            className="lg:col-span-7 p-8 rounded-2xl glass-card text-left relative overflow-hidden flex flex-col justify-center"
          >
            {isSent && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 bg-(--bg)/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-6 animate-fadeIn"
              >
                <CheckCircle2 className="w-16 h-16 text-(--ink) mb-4" aria-hidden="true" />
                <h3 className="text-xl font-bold text-(--ink-strong) mb-2">Message Sent!</h3>
                <p className="text-sm text-(--muted) max-w-xs font-light">
                  Thanks for reaching out — Success will get back to you within 24 hours.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full py-2.5 px-4 rounded-xl bg-(--bg)/60 border border-(--border) text-(--ink-strong) text-sm focus:outline-none focus:border-(--border-strong) transition-colors"
                    placeholder="Sudip Mahat"
                    autoComplete="name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full py-2.5 px-4 rounded-xl bg-(--bg)/60 border border-(--border) text-(--ink-strong) text-sm focus:outline-none focus:border-(--border-strong) transition-colors"
                    placeholder="sudip@gmail.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                  Inquiry Type
                </legend>
                <input type="hidden" name="type" value={formData.type} />
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'fitness', label: 'Fitness' },
                    { id: 'other', label: 'General' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={formData.type === t.id}
                      onClick={() => setFormData({ ...formData, type: t.id })}
                      className={`py-2 px-1 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                        formData.type === t.id
                          ? 'bg-(--ink) border-(--ink) text-(--bg)'
                          : 'bg-(--bg)/40 border-(--border) text-(--muted) hover:text-(--ink-strong)'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full py-2.5 px-4 rounded-xl bg-(--bg)/60 border border-(--border) text-(--ink-strong) text-sm focus:outline-none focus:border-(--border-strong) transition-colors resize-none"
                  placeholder="Hey Success, I'd like to get a custom training plan and learn more about..."
                  required
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-500">
                  Something went wrong sending your message. Please try again, or email successgrg.fit@gmail.com directly.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-bold bg-(--ink) text-(--bg) hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
