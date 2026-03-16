const reviews = [
  {
    name: "Priya Sharma",
    rating: "⭐ ⭐ ⭐ ⭐ ⭐",
    text: "Excellent dental service. Very professional doctors.",
  },
  {
    name: "Rahul Verma",
    rating: "⭐ ⭐ ⭐ ⭐ ⭐",
    text: "Best dental clinic. Pain free treatment.",
  },
  {
    name: "Neha Gupta",
    rating: "⭐ ⭐ ⭐ ⭐ ⭐",
    text: "Friendly staff and affordable treatment.",
  },
];

export default function Reviews() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Patient Reviews
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Real experiences from patients who trusted SmileCare with their smile.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-5 md:p-6 h-full flex flex-col justify-between"
            >
              <div>
                <p className="text-amber-500 text-sm mb-1">{review.rating}</p>
                <blockquote className="text-sm md:text-base text-slate-700 mb-4">
                  &quot;{review.text}&quot;
                </blockquote>
              </div>
              <figcaption className="text-sm font-semibold text-slate-900">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

