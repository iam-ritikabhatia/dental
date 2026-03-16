export const metadata = {
  title: "About Us | SmileCare Dental Clinic",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-xs font-semibold tracking-wide text-primary uppercase mb-2">
              About SmileCare
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Compassionate Dental Care for Every Smile
            </h1>
            <p className="text-sm md:text-base text-slate-600 mb-4">
              SmileCare Dental Clinic is dedicated to providing high-quality,
              gentle, and affordable dental care in a warm and welcoming
              environment. We combine modern technology with a patient-first
              approach to ensure that every visit is as comfortable and
              stress-free as possible.
            </p>
            <p className="text-sm md:text-base text-slate-600 mb-4">
              From routine checkups and cleanings to advanced restorative and
              cosmetic treatments, we focus on preventive care and long-term
              oral health. Our team takes the time to explain every procedure,
              answer your questions, and create personalized treatment plans.
            </p>

            <div className="mt-6">
              <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">
                Doctor&apos;s Experience
              </h2>
              <p className="text-sm md:text-base text-slate-600 mb-2">
                Our lead dentist has years of experience in general, cosmetic,
                and restorative dentistry, having treated hundreds of patients
                with a wide range of dental needs.
              </p>
              <ul className="list-disc list-inside text-sm md:text-base text-slate-600 space-y-1">
                <li>Expertise in root canal therapy and pain management</li>
                <li>Trained in modern cosmetic procedures and smile design</li>
                <li>Patient-focused, gentle approach to dental anxiety</li>
              </ul>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600">
                  To deliver high-quality, ethical, and comfortable dental care
                  that improves both oral health and confidence.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600">
                  To be a trusted dental clinic known for compassionate care,
                  advanced treatments, and beautiful smiles.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl overflow-hidden border border-sky-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1520013337301-cc80c74f7b12?auto=format&fit=crop&w=1000&q=80"
                alt="Dental clinic interior"
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>
            <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900 mb-1">
                Why Patients Choose Us
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Modern, hygienic, and comfortable clinic environment</li>
                <li>Transparent pricing and treatment options</li>
                <li>Personalized care for children, adults, and seniors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

