import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  const { email, phone, location, githubUrl, linkedinUrl } = portfolioData.personalInfo;
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-[120px] -z-10 animate-pulse-slow" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-[var(--accent-color)] mb-2"
          >
            Contact
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Get In Touch
          </motion.h3>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Info Panels - 5 cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-3xl border border-[var(--border-color)] flex-1 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-bold text-[var(--text-primary)] mb-6 flex items-center">
                  <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                  Contact Information
                </h4>
                
                {/* Contact cards */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-[var(--accent-color)]">
                      <Icon name="FaEnvelope" size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block">
                        Email
                      </span>
                      <a href={`mailto:${email}`} className="text-sm font-semibold text-[var(--text-primary)] hover:underline">
                        {email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-[var(--accent-color)]">
                      <Icon name="FaPhone" size={18} className="transform rotate-90" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block">
                        Contact
                      </span>
                      <a href={`tel:${phone}`} className="text-sm font-semibold text-[var(--text-primary)] hover:underline">
                        {phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-[var(--accent-color)]">
                      <Icon name="FaLocationDot" size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block">
                        Location
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Socials quick link in card footer */}
              <div className="pt-8 border-t border-[var(--border-color)] mt-8">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block mb-4">
                  Connect on Socials
                </span>
                <div className="flex items-center space-x-4">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl border border-[var(--border-color)] bg-white/90 shadow-sm hover:border-[var(--accent-color)] hover:shadow-md transition-all"
                    aria-label="GitHub Profile"
                  >
                    <Icon name="FaGithub" size={20} color="#171515" />
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl border border-[var(--border-color)] bg-white/90 shadow-sm hover:border-[var(--accent-color)] hover:shadow-md transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <Icon name="FaLinkedin" size={20} color="#0A66C2" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form Panel - 7 cols */}
          <div className="lg:col-span-7 flex">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-3xl border border-[var(--border-color)] w-full flex flex-col justify-center"
            >
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-12 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Message Sent!</h4>
                    <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
                      Thank you for contacting me. I will review your message and respond shortly.
                    </p>
                    <button
                      onClick={() => setSubmitStatus(null)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-semibold text-xs tracking-wider uppercase cursor-pointer"
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h4 className="text-xl font-bold text-[var(--text-primary)] mb-1 flex items-center">
                      <span className="h-6 w-1 bg-gradient-accent rounded-full mr-3" />
                      Send a Message
                    </h4>
                    
                    {/* Grid for Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/40 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all ${
                            errors.name ? 'border-red-500' : 'border-[var(--border-color)]'
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.name && <span className="text-xs text-red-500 font-medium mt-1 block">{errors.name}</span>}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/40 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all ${
                            errors.email ? 'border-red-500' : 'border-[var(--border-color)]'
                          }`}
                          placeholder="johndoe@example.com"
                        />
                        {errors.email && <span className="text-xs text-red-500 font-medium mt-1 block">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/40 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all ${
                          errors.subject ? 'border-red-500' : 'border-[var(--border-color)]'
                        }`}
                        placeholder="Project Collaboration"
                      />
                      {errors.subject && <span className="text-xs text-red-500 font-medium mt-1 block">{errors.subject}</span>}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)] block mb-2">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/40 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all resize-none ${
                          errors.message ? 'border-red-500' : 'border-[var(--border-color)]'
                        }`}
                        placeholder="Hi, I'd like to collaborate with you on..."
                      />
                      {errors.message && <span className="text-xs text-red-500 font-medium mt-1 block">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-accent text-white font-semibold text-sm tracking-wider uppercase cursor-pointer hover:shadow-lg active:scale-98 transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          {/* Spinner */}
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <span>Send Message</span>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
