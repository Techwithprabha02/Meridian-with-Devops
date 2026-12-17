import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, Mail, MapPin, Phone } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function About() {
  const [imgError, setImgError] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!contactForm.name.trim()) nextErrors.name = 'Name is required.';
    if (!contactForm.email.trim() || !EMAIL_REGEX.test(contactForm.email.trim())) {
      nextErrors.email = 'Valid email is required.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="space-y-16 py-12">
      {/* Intro & Studio Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold tracking-wide text-violet-700">
              About Meridian
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance leading-tight">
              Helping students, freshers, and professionals navigate what comes next.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Meridian brings full-time job opportunities and structured internships together in
              one focused search platform. Whether you are applying for your first summer
              internship or stepping into a senior engineering role, Meridian makes discovery
              clear, calm, and organized.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/jobs"
                className="px-5 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Explore Jobs
              </Link>
              <Link
                to="/internships"
                className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-lg transition-colors"
              >
                Browse Internships
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
              {!imgError ? (
                <img
                  src="/src/assets/images/about_meridian_studio_1797397592283.jpg"
                  alt="Students and professionals reviewing portfolios and wireframes around a collaborative studio table"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-white">
                  <Compass className="w-10 h-10 text-violet-400 mb-3" />
                  <p className="font-semibold">Meridian Career Studio</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Finding early-career roles and professional openings shouldn’t require juggling
              scattered tabs. Meridian unifies transparent compensation info, skill tags, and
              browser-saved bookmarks in one fast interface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <p className="text-xs font-semibold text-violet-700">01. Students &amp; Freshers</p>
              <h3 className="text-base font-bold text-slate-950">Dedicated Internship Filters</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Filter quickly by paid stipends vs. academic credit tracks, duration, domain,
                and remote availability.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <p className="text-xs font-semibold text-violet-700">02. Working Professionals</p>
              <h3 className="text-base font-bold text-slate-950">Transparent Role Details</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Inspect salary ranges, work modes, experience requirements, and core stacks
                before visiting an external application page.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <p className="text-xs font-semibold text-violet-700">03. Sample Demo Data</p>
              <h3 className="text-base font-bold text-slate-950">Privacy-First Local Storage</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                All listings on Meridian are illustrative sample opportunities, and your saved
                bookmarks stay privately inside your browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">Contact Us</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Have feedback about Meridian or questions about our demo catalog? Reach out
              using the contact details or send a message below.
            </p>

            <div className="pt-2 space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
                <span>hello@meridian-careers.example</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
                <span>+1 (415) 555-0192 (Placeholder)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
                <span>548 Market St, San Francisco, CA · Remote Team</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2
                  className="w-10 h-10 text-emerald-600 mx-auto"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-slate-950">Message received</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out. This frontend contact form has recorded your
                  sample inquiry locally.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Jordan Lee"
                      className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm text-slate-950 focus:outline-none focus:bg-white ${
                        errors.name
                          ? 'border-red-400'
                          : 'border-slate-200 focus:border-violet-600'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="jordan@example.com"
                      className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm text-slate-950 focus:outline-none focus:bg-white ${
                        errors.email
                          ? 'border-red-400'
                          : 'border-slate-200 focus:border-violet-600'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => {
                      setContactForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Share your feedback or question..."
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm text-slate-950 focus:outline-none focus:bg-white ${
                      errors.message
                        ? 'border-red-400'
                        : 'border-slate-200 focus:border-violet-600'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
