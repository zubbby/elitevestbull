import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Clock, ShieldCheck, MessageCircle, Loader2, ArrowRight } from 'lucide-react';
import { MarketingHero } from '../components/marketing/PageHero';
import { ScrollReveal, FaqSection } from '../components/marketing/CtaBand';
import { COMPANY } from '../content/company';
import { CONTACT_FAQ } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';
import api from '../api/axios';

const SUBJECT_LABELS = {
  onboarding: 'Client onboarding',
  compliance: 'Registration & compliance',
  technical: 'Technical support',
  general: 'General enquiry',
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const subjectLine =
        SUBJECT_LABELS[formData.subject] || formData.subject || 'General enquiry';

      await api.post('/contact/', {
        name: formData.name,
        email: formData.email,
        subject: subjectLine,
        message: formData.message,
      });

      setStatus({
        type: 'success',
        message:
          'Your message has been received. We will respond during New York business hours.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus({ type: '', message: '' }), 8000);
    } catch (err) {
      const detail =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        (typeof err.response?.data === 'object'
          ? Object.values(err.response.data).flat().join(' ')
          : null);

      setStatus({
        type: 'error',
        message:
          detail ||
          'We could not send your message. Please try again or email us directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mkt-page">
      <MarketingHero
        eyebrow="Client services"
        breadcrumb="Contact"
        title="We're here when you need answers"
        subtitle={`Reach ${COMPANY.legalName} for onboarding, documentation, and general enquiries. Professional support during ${COMPANY.businessHours}.`}
        image={MARKETING_IMAGES.contact.hero}
        imageAlt="Modern office and client support"
      >
        <>
          <a href={`mailto:${COMPANY.email.general}`} className="mkt-btn mkt-btn--primary">
            Email us directly
          </a>
          <a href={`tel:${COMPANY.phone}`} className="mkt-btn mkt-btn--outline-light">
            {COMPANY.phoneDisplay}
          </a>
        </>
      </MarketingHero>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-contact-grid">
            <ScrollReveal>
              <div className="mkt-card mkt-glass">
                <h2 className="mkt-title" style={{ fontSize: '1.35rem', marginBottom: '1.5rem' }}>
                  Registered office
                </h2>
                <div className="mkt-contact-item">
                  <MapPin size={20} style={{ color: 'var(--mkt-accent)', flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{COMPANY.jurisdiction}</p>
                    <p className="text-secondary text-sm whitespace-pre-line">{COMPANY.registeredOffice}</p>
                  </div>
                </div>
                <div className="mkt-contact-item">
                  <Mail size={20} style={{ color: 'var(--mkt-accent)', flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Email</p>
                    <p className="text-secondary text-sm">
                      <a href={`mailto:${COMPANY.email.general}`}>{COMPANY.email.general}</a>
                    </p>
                    <p className="text-secondary text-sm">
                      <a href={`mailto:${COMPANY.email.support}`}>{COMPANY.email.support}</a>
                    </p>
                  </div>
                </div>
                <div className="mkt-contact-item">
                  <Phone size={20} style={{ color: 'var(--mkt-accent)', flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Telephone</p>
                    <a href={`tel:${COMPANY.phone}`} className="text-secondary text-sm hover:underline">
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="mkt-contact-item">
                  <Clock size={20} style={{ color: 'var(--mkt-accent)', flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Business hours</p>
                    <p className="text-secondary text-sm">{COMPANY.businessHours}</p>
                    <p className="text-secondary text-sm mt-1">{COMPANY.supportNote}</p>
                  </div>
                </div>

                <div
                  className="mkt-glass"
                  style={{
                    marginTop: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <MessageCircle size={22} style={{ color: 'var(--mkt-accent)', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Live chat</p>
                    <p className="text-secondary text-sm" style={{ marginTop: '0.35rem' }}>
                      Use the chat widget on this page for quick questions during business hours.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="mkt-card mkt-glass mkt-form mkt-form-premium">
                <h2 className="mkt-title" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                  Enquiry form
                </h2>
                <p className="text-secondary text-sm mb-8">
                  Do not include passwords or payment card details.
                </p>

                {status.message && (
                  <div
                    className="mb-6 p-4 rounded-lg flex items-center gap-3 text-sm"
                    role="alert"
                    style={{
                      background:
                        status.type === 'success'
                          ? 'rgba(16, 185, 129, 0.1)'
                          : 'rgba(220, 38, 38, 0.08)',
                      border:
                        status.type === 'success'
                          ? '1px solid rgba(16, 185, 129, 0.25)'
                          : '1px solid rgba(220, 38, 38, 0.2)',
                      color:
                        status.type === 'success' ? 'var(--success-color)' : 'var(--danger-color)',
                    }}
                  >
                    <ShieldCheck size={18} aria-hidden="true" />
                    {status.message}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="input-group mb-0">
                      <label className="input-label" htmlFor="name">Full name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="input-field"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="input-group mb-0">
                      <label className="input-label" htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="input-field"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      required
                      className="input-field appearance-none"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="" disabled>Select a topic</option>
                      <option value="onboarding">Client onboarding</option>
                      <option value="compliance">Registration & compliance</option>
                      <option value="technical">Technical support</option>
                      <option value="general">General enquiry</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      required
                      rows="6"
                      className="input-field"
                      style={{ resize: 'vertical' }}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="mkt-btn mkt-btn--primary"
                    style={{ width: '100%', marginTop: '0.5rem' }}
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Submit enquiry <ArrowRight size={18} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section--alt">
        <div className="mkt-container">
          <div className="mkt-split">
            <ScrollReveal>
              <div className="mkt-split__image">
                <img
                  src={MARKETING_IMAGES.contact.support}
                  alt="Customer support team"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <span className="mkt-eyebrow">Visit us</span>
                <h2 className="mkt-title">Auckland headquarters</h2>
                <p className="mkt-lead">{COMPANY.addressDisplay}</p>
                <p className="text-secondary text-sm" style={{ marginTop: '1rem' }}>
                  Meetings by appointment. For document requests, use the form or email{' '}
                  <a href={`mailto:${COMPANY.email.general}`} style={{ color: 'var(--mkt-accent)' }}>
                    {COMPANY.email.general}
                  </a>
                  .
                </p>
                <Link to="/about" className="mkt-btn mkt-btn--outline" style={{ marginTop: '1.5rem' }}>
                  Learn about our firm
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FaqSection items={CONTACT_FAQ} title="Contact & support FAQ" />
    </div>
  );
};

export default Contact;
