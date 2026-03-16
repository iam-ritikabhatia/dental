export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-white via-sky-50 to-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">
            SmileCare Dental Clinic
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Healthy Smiles Start Here
          </h1>
          <p className="text-slate-600 mb-6 text-sm md:text-base">
            Comprehensive, gentle, and modern dental care for your entire
            family. From preventive checkups to advanced treatments, we are
            dedicated to keeping your smile bright and healthy.
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <a
              href="https://wa.me/918766619779"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white font-semibold text-sm shadow-sm hover:bg-primary-light transition-colors"
            >
              Book Appointment
            </a>
            <span className="text-xs md:text-sm text-slate-500">
              Open Monday to Saturday &middot; 9:00 AM - 8:00 PM
            </span>
          </div>
          <div className="flex gap-6 text-xs md:text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-900">Pain-free Dentistry</p>
              <p>Modern equipment and gentle techniques.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Experienced Doctors</p>
              <p>Personalized care for every patient.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden border border-sky-100 shadow-xl bg-white">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80"
              alt="Dentist with patient"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="p-4 md:p-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">Your Trusted Dental Partner</p>
                <p className="text-sm md:text-base font-semibold text-slate-900">
                  1000+ happy patients
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Average Rating</p>
                <p className="text-lg font-semibold text-amber-500">5.0 ★</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

