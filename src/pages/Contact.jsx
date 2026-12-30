import { useRef, useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from '../components/Icons';

const COOLDOWN_MS = 30000;
const MIN_FILL_MS = 2000;
const COOLDOWN_STORAGE_KEY = 'contact_last_submit_at';

// Configure VITE_CONTACT_ENDPOINT with your FormSubmit random token URL to avoid exposing an email in the endpoint.
const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  ['https://formsubmit.co/ajax/', 'bipronathsaha', '@', 'gmail.com'].join('');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });

  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const mountedAtRef = useRef(Date.now());

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent drop if bot fills hidden honeypot or submits faster than a human
    if (formData._honey.trim() !== '' || Date.now() - mountedAtRef.current < MIN_FILL_MS) {
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '', _honey: '' });
      return;
    }

    try {
      const lastSubmit = Number(sessionStorage.getItem(COOLDOWN_STORAGE_KEY) || 0);
      const remainingMs = COOLDOWN_MS - (Date.now() - lastSubmit);
      if (remainingMs > 0) {
        const waitSec = Math.ceil(remainingMs / 1000);
        setStatus(`Please wait ${waitSec}s before sending another message.`);
        return;
      }
    } catch {
      // Ignore sessionStorage errors in restricted browsing modes
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !EMAIL_PATTERN.test(email) || !subject || !message) {
      setStatus('Please enter valid details in all fields.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Sending...');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _honey: formData._honey,
          _template: 'table',
        }),
      });

      if (response.ok) {
        try {
          sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
        } catch {
          // Ignore sessionStorage errors
        }
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '', _honey: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('Failed to send message. Please try again.');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch {
      setStatus('An error occurred. Please try again later.');
      setTimeout(() => setStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-dark-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 hero-reveal">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-primary-500">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="hero-reveal">
            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-primary-500 shrink-0">
                  <FaEnvelope size={20} />
                </div>
                <div className="ml-4">
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <a href="mailto:bipronathsaha@gmail.com" className="text-gray-400 hover:text-primary-500 transition-colors">
                    bipronathsaha@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-primary-500 shrink-0">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div className="ml-4">
                  <h3 className="text-white font-semibold mb-1">Location</h3>
                  <p className="text-gray-400">Bangladesh</p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mt-12 mb-6">Follow Me</h2>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/bipronath-saha" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-white hover:bg-primary-500 transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com/BipronathSaha12" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-white hover:bg-primary-500 transition-colors">
                <FaGithub size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-dark-800 p-8 rounded-xl border border-dark-700 hero-reveal">
            <h2 className="text-2xl font-bold text-white mb-6">Send Me a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field to catch automated spam bots */}
              <input
                type="text"
                name="_honey"
                value={formData._honey}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} maxLength={100} required className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} maxLength={150} required className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} maxLength={150} required className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} maxLength={2000} required rows={5} className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full bg-primary-500 text-white font-bold rounded-lg px-4 py-3 hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {status && (
                <p className={`text-center font-medium ${status.includes('success') ? 'text-green-500' : 'text-primary-500'}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
