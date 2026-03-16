"use client";

import { useState } from "react";

export default function DiagnosisCalculator() {
  const [painLevel, setPainLevel] = useState("");
  const [sensitivity, setSensitivity] = useState("no");
  const [swelling, setSwelling] = useState("no");
  const [result, setResult] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const pain = Number(painLevel);

    if (!pain || pain < 1 || pain > 10) {
      setResult("Please enter a pain level between 1 and 10.");
      return;
    }

    let message = "";

    if (pain <= 3 && sensitivity === "yes" && swelling === "no") {
      message = "Mild tooth sensitivity. Possible early cavity or enamel wear.";
    } else if (pain >= 4 && pain <= 6 && sensitivity === "yes") {
      message = "Possible cavity or nerve irritation. Schedule a dental checkup soon.";
    } else if (pain >= 7 && swelling === "yes") {
      message = "Severe pain with swelling. Possible gum infection or abscess. Visit the dentist immediately.";
    } else if (swelling === "yes") {
      message = "Swelling detected. Possible gum infection. Please see a dentist.";
    } else {
      message = "Pain present. Could be cavity, grinding, or gum issue. A dental examination is recommended.";
    }

    setResult(message);
  };

  return (
    <section className="py-12 md:py-16 bg-sky-50/80">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Tooth Pain Diagnosis Helper
            </h2>
            <p className="text-slate-600 text-sm md:text-base mb-4">
              This simple tool gives a{" "}
              <span className="font-semibold">rough indication</span> of what
              might be causing your tooth pain based on your symptoms.
            </p>
            <p className="text-xs md:text-sm text-slate-500">
              This is not a medical diagnosis. For accurate treatment, please
              book an appointment with our dentist.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-sky-100 shadow-sm p-4 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-4 text-sm md:text-base">
              <div>
                <label
                  htmlFor="painLevel"
                  className="block font-semibold text-slate-800 mb-1.5"
                >
                  Pain Level (1-10)
                </label>
                <input
                  id="painLevel"
                  type="number"
                  min="1"
                  max="10"
                  value={painLevel}
                  onChange={(e) => setPainLevel(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-primary"
                  placeholder="e.g. 5"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="font-semibold text-slate-800 mb-1.5">
                    Sensitivity
                  </p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSensitivity("yes")}
                      className={`flex-1 px-3 py-2 rounded-lg border text-xs md:text-sm ${
                        sensitivity === "yes"
                          ? "bg-primary text-white border-primary"
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setSensitivity("no")}
                      className={`flex-1 px-3 py-2 rounded-lg border text-xs md:text-sm ${
                        sensitivity === "no"
                          ? "bg-primary text-white border-primary"
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 mb-1.5">Swelling</p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSwelling("yes")}
                      className={`flex-1 px-3 py-2 rounded-lg border text-xs md:text-sm ${
                        swelling === "yes"
                          ? "bg-primary text-white border-primary"
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setSwelling("no")}
                      className={`flex-1 px-3 py-2 rounded-lg border text-xs md:text-sm ${
                        swelling === "no"
                          ? "bg-primary text-white border-primary"
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-primary text-white text-sm md:text-base font-semibold hover:bg-primary-light transition-colors"
              >
                Check Diagnosis
              </button>
            </form>
            {result && (
              <div className="mt-4 rounded-xl bg-sky-50 border border-sky-100 p-3 md:p-4 text-xs md:text-sm text-slate-800">
                <p className="font-semibold mb-1">Possible Cause:</p>
                <p>{result}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

