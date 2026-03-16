export const metadata = {
  title: "Contact | SmileCare Dental Clinic",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-[1.1fr,1.2fr] gap-10 items-start">
          <div>
            <p className="text-xs font-semibold tracking-wide text-primary uppercase mb-2">
              Contact Us
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              We&apos;re here to help your smile
            </h1>
            <p className="text-sm md:text-base text-slate-600 mb-6">
              Reach out to book an appointment, ask a question, or learn more
              about our treatments.
            </p>

            <div className="space-y-4 text-sm md:text-base text-slate-700">
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">
                  Clinic Address
                </h2>
                <p>
                  SmileCare Dental Clinic
                  <br />
                  (Add your full address here)
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">
                  Phone &amp; Email
                </h2>
                <p>
                  Phone:{" "}
                  <a href="tel:+918766619779" className="font-semibold">
                    +91 8766619779
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:info@smilecaredental.com">
                    info@smilecaredental.com
                  </a>
                </p>
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">
                  WhatsApp
                </h2>
                <p className="mb-2">
                  Message us directly on WhatsApp to book or reschedule an
                  appointment.
                </p>
                <a
                  href="https://wa.me/918766619779"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 md:h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1161009458!2d72.74109970603648!3d19.08219783983484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63b0a37b7c7%3A0xdeb8b1b665fb692e!2sDental%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SmileCare Dental Clinic Location"
              ></iframe>
            </div>
            <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 text-xs md:text-sm text-slate-700">
              <p className="font-semibold text-slate-900 mb-1">
                Clinic Timings
              </p>
              <p>Monday - Saturday: 9:00 AM to 8:00 PM</p>
              <p>Sunday: By prior appointment only</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

