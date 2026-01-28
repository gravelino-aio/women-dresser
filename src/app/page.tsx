"use client";
import React, { useState, useRef } from "react";

const CloudIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 opacity-70 text-slate-400 group-hover:text-brand-primary transition-colors">
    <path d="M17.5 19L9 19C6.23858 19 4 16.7614 4 14C4 11.2386 6.23858 9 9 9L9.5 9C10.1042 5.56116 13.0409 3 16.5 3C20.0899 3 23 5.91015 23 9.5C23 11.5204 22.072 13.3245 20.6212 14.5" />
  </svg>
);

const SparklesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1">
    <path d="M12 2L14.7 8.3L21 11L14.7 13.7L12 20L9.3 13.7L3 11L9.3 8.3L12 2Z" />
    <path d="M18 16L19.3 18.3L22 19L19.3 19.7L18 22L16.7 19.7L14 19L16.7 18.3L18 16Z" />
    <path d="M5 3L6.3 5.3L9 6L6.3 6.7L5 9L3.7 6.7L1 6L3.7 5.3L5 3Z" />
  </svg>
);

export default function Home() {
  const [humanImg, setHumanImg] = useState<string | null>(null);
  const [garmImg, setGarmImg] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [category, setCategory] = useState<"upper_body" | "lower_body" | "dresses">("upper_body");

  const humanInputRef = useRef<HTMLInputElement>(null);
  const garmInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startTryOn = async () => {
    if (!humanImg || !garmImg) return alert("Please upload both photos!");

    setLoading(true);
    setResult(null);

    try {
      const endpoint = "/api/banana-fusion";

      const requestBody = {
        personImage: humanImg,
        garmentImage: garmImg,
        prompt: "Dress the person from the first image in the clothing from the second image, maintaining a cinematic fashion photography style.",
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      if (data.result) {
        const output = data.result;
        if (Array.isArray(output)) {
          setResult(output[0]);
        } else if (typeof output === 'string') {
          setResult(output);
        } else {
          setResult((output as any)?.url || output);
        }
      } else {
        throw new Error("No result returned from API");
      }

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      alert("Error: " + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative py-12 px-6 flex flex-col items-center overflow-x-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/20 blur-[120px] rounded-full -z-10 animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-accent/20 blur-[120px] rounded-full -z-10 animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl w-full flex flex-col items-center">
        <header className="text-center mb-16 animate-float px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-br from-yellow-100 via-lime-200 to-emerald-200">
            Virtual Try-On
          </h1>
          <p className="text-xl text-stone-400 max-w-2xl mx-auto font-light leading-relaxed">
            Experience fashion in a new dimension. Upload your photo and a garment to see the magic happen instantly.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mb-12">
          <div
            onClick={() => humanInputRef.current?.click()}
            className="glass-card p-4 group cursor-pointer transition-all duration-500 hover:border-brand-primary/30 hover:scale-[1.01]"
          >
            <div className="relative h-[450px] w-full rounded-2xl overflow-hidden bg-slate-950/40 flex flex-col items-center justify-center border-2 border-dashed border-white/5 group-hover:border-brand-primary/20 transition-all">
              {humanImg ? (
                <img src={humanImg} alt="Human" className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div className="text-center p-8">
                  <div className="mb-4 bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-brand-primary/10">
                    <CloudIcon />
                  </div>
                  <h3 className="text-lg font-bold mb-1">1. Your Photo</h3>
                  <p className="text-sm text-slate-500">Perfect for full-body portraits</p>
                </div>
              )}
            </div>
            <input type="file" ref={humanInputRef} onChange={(e) => handleFileChange(e, setHumanImg)} className="hidden" accept="image/*" />
          </div>

          <div
            onClick={() => garmInputRef.current?.click()}
            className="glass-card p-4 group cursor-pointer transition-all duration-500 hover:border-brand-secondary/30 hover:scale-[1.01]"
          >
            <div className="relative h-[450px] w-full rounded-2xl overflow-hidden bg-slate-950/20 flex flex-col items-center justify-center border-2 border-dashed border-white/5 group-hover:border-brand-secondary/20 transition-all">
              {garmImg ? (
                <img src={garmImg} alt="Garment" className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div className="text-center p-8">
                  <div className="mb-4 bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-brand-secondary/10">
                    <CloudIcon />
                  </div>
                  <h3 className="text-lg font-bold mb-1">2. Clothing Item</h3>
                  <p className="text-sm text-slate-500">Upload any garment you'd like to try</p>
                </div>
              )}
            </div>
            <input type="file" ref={garmInputRef} onChange={(e) => handleFileChange(e, setGarmImg)} className="hidden" accept="image/*" />
          </div>
        </section>

        <div className="glass-card p-2 mb-10 flex gap-2">
          {(["upper_body", "lower_body", "dresses"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${category === cat
                ? "bg-brand-primary text-stone-900 shadow-lg shadow-brand-primary/20"
                : "text-stone-400 hover:text-stone-100 hover:bg-stone-800/50"
                }`}
            >
              {cat === "upper_body" ? "Upper Body" : cat === "lower_body" ? "Lower Body" : "Dresses/Overall"}
            </button>
          ))}
        </div>

        <button
          onClick={startTryOn}
          disabled={loading || !humanImg || !garmImg}
          className="magic-button flex items-center justify-center min-w-[240px] mb-20 disabled:scale-100"
        >
          {loading ? (
            <div className="flex items-center">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
              <span>Creating Magic...</span>
            </div>
          ) : (
            <>
              <SparklesIcon />
              <span>Transform Look</span>
            </>
          )}
        </button>

        {result && (
          <section className="w-full animate-in fade-in slide-in-from-bottom-10 duration-1000 mb-20 flex flex-col items-center">
            <div className="glass-card p-1 max-w-2xl w-full overflow-hidden relative">
              <div className="p-4 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 mb-1 rounded-t-3xl flex justify-between items-center px-8 border-b border-white/5">
                <h2 className="text-xl font-bold flex items-center text-stone-100">
                  <SparklesIcon />
                  Your New Look
                </h2>
              </div>

              <div className="relative aspect-[3/4] w-full bg-slate-900 flex items-center justify-center">
                <img src={result} alt="Magic Result" className="max-w-full max-h-full object-contain rounded-b-2xl shadow-inner" />
              </div>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-auto py-8 text-slate-500 text-sm border-t border-white/5 w-full text-center">
        Built with AI & Passion &copy; 2026
      </footer>
    </main >
  );
}