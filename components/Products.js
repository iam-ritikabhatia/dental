const products = [
  {
    name: "Toothbrush Small",
    price: "₹99",
    size: "For kids & sensitive gums",
    image:
      "https://images.unsplash.com/photo-1592201426557-2910959f0d95?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Toothbrush Medium",
    price: "₹129",
    size: "Everyday gentle cleaning",
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Toothbrush Large",
    price: "₹149",
    size: "For thorough deep cleaning",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Products() {
  return (
    <section className="py-12 md:py-16 bg-sky-50/60">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Recommended Toothbrushes
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Dentist-approved toothbrushes for different age groups and oral needs.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm flex flex-col"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 md:h-44 object-cover"
              />
              <div className="p-4 md:p-5 flex-1 flex flex-col">
                <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 mb-3">
                  {product.size}
                </p>
                <p className="text-lg font-semibold text-primary mb-4">
                  {product.price}
                </p>
                <button className="mt-auto inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-light transition-colors">
                  Buy Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

