export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-sm md:text-base">
            SmileCare Dental Clinic
          </p>
          <p className="text-xs md:text-sm text-slate-400">
            Healthy Smiles Start Here
          </p>
        </div>
        <div className="text-xs md:text-sm text-slate-400">
          <p>© {new Date().getFullYear()} SmileCare Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

