import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white/80 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white font-semibold">
            SC
          </span>
          <div className="leading-tight">
            <p className="font-semibold text-slate-900">
              SmileCare Dental Clinic
            </p>
            <p className="text-xs text-slate-500">
              Healthy Smiles Start Here
            </p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <Link href="/about" className="hover:text-primary">
            About
          </Link>
          <Link href="/contact" className="hover:text-primary">
            Contact
          </Link>
          <a
            href="https://wa.me/918766619779"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-primary text-white hover:bg-primary-light transition-colors"
          >
            Book Appointment
          </a>
        </nav>
        <div className="md:hidden">
          <a
            href="https://wa.me/918766619779"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-primary text-xs text-white hover:bg-primary-light transition-colors"
          >
            Book
          </a>
        </div>
      </div>
    </header>
  );
}

