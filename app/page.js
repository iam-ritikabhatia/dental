import Hero from "../components/Hero";
import Services from "../components/Services";
import Products from "../components/Products";
import Reviews from "../components/Reviews";
import DiagnosisCalculator from "../components/DiagnosisCalculator";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden border border-sky-100 bg-slate-900">
            <div className="grid md:grid-cols-[3fr,2fr] items-stretch">
              <div className="relative w-full h-56 md:h-72 bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/afqWgqUDQ5U"
                  title="Dental Care Tips"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5 md:p-7 flex flex-col justify-center text-slate-50">
                <p className="text-xs uppercase tracking-wide text-sky-300 mb-2">
                  Dental Health Education
                </p>
                <h2 className="text-xl md:text-2xl font-semibold mb-2">
                  Learn how to take care of your teeth
                </h2>
                <p className="text-xs md:text-sm text-slate-300 mb-4">
                  Watch this video to understand the basics of daily oral
                  hygiene, brushing techniques, and how to prevent common dental
                  problems.
                </p>
                <a
                  href="https://youtu.be/afqWgqUDQ5U?si=wSnKKqDkfGaPthsT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl overflow-hidden border border-sky-400/40 bg-slate-900/60 mb-3"
                >
                  <div className="relative">
                    <img
                      src="https://img.youtube.com/vi/afqWgqUDQ5U/maxresdefault.jpg"
                      alt="Dental care video thumbnail"
                      className="w-full h-32 md:h-36 object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                        <div className="ml-0.5 w-0 h-0 border-t-[8px] border-b-[8px] border-l-[12px] border-t-transparent border-b-transparent border-l-white" />
                      </div>
                    </div>
                  </div>
                </a>
                <p className="text-xs md:text-sm text-sky-200">
                  Regular brushing, flossing, and professional cleanings are the
                  key to a lifelong healthy smile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Products />
      <Reviews />
      <DiagnosisCalculator />
    </>
  );
}

