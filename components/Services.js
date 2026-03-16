export default function Services() {
  const services = [
    {
      name: "Teeth Cleaning",
      description:
        "Professional dental cleaning to remove plaque, tartar, and stains for a brighter, healthier smile.",
    },
    {
      name: "Root Canal",
      description:
        "Pain-free root canal treatment to save infected teeth and relieve severe toothache.",
    },
    {
      name: "Teeth Whitening",
      description:
        "Safe and effective whitening treatments to lighten discoloration and restore natural shine.",
    },
    {
      name: "Dental Implants",
      description:
        "Long-lasting replacement for missing teeth that look, feel, and function like natural ones.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Our Dental Services
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Complete dental solutions for preventive, restorative, and cosmetic care.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-2xl border border-slate-100 bg-sky-50/40 p-5 md:p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {service.name}
              </h3>
              <p className="text-sm md:text-base text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

