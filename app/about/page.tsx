// app/about/page.tsx
"use client";

import UnicornScene from "unicornstudio-react/next";

export default function About() {
  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden text-white">

      {/* ---- Unicorn background ---- */}
      <div className="fixed inset-0 z-0">
        <UnicornScene
          projectId="avZugyW8iI705URTAQEb"
          width="100%"
          height="100%"
        />
      </div>

      {/* ---- About content ---- */}
      <section className="relative z-10 w-full max-w-6xl mx-auto text-center px-6 pt-40 pb-32 space-y-16">
        
        {/* Intro */}
        <div className="glass-card liquid-radius backdrop-blur-2xl p-10 shadow-figma-soft">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Void</h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            <span className="font-semibold text-white">Void</span> is an 
            AI-powered conversational interface that makes{" "}
            <span className="font-semibold text-white">
              ARGO Ocean Data
            </span>{" "}
            more accessible. By combining Large Language Models (LLMs) with 
            modern visualization dashboards, FloatChat helps researchers, 
            policymakers, and enthusiasts interact with complex oceanographic 
            data using natural language.
          </p>
        </div>

        {/* Mission */}
        <div className="glass-card liquid-radius backdrop-blur-2xl p-10 shadow-figma-soft text-left">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-slate-200 leading-relaxed">
            The ocean holds the key to understanding climate change, marine 
            biodiversity, and global ecosystems. However, the datasets are 
            vast and complex. FloatChat’s mission is to{" "}
            <span className="text-white font-semibold">
              democratize access to ocean data
            </span>{" "}
            by simplifying discovery, exploration, and visualization for 
            everyone — not just technical experts.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card liquid-radius backdrop-blur-2xl p-8 shadow-figma-soft text-left">
            <h3 className="text-xl font-semibold mb-3">Conversational Data Discovery</h3>
            <p className="text-slate-200">
              Query ARGO datasets with natural language — no coding or 
              complex tools required.
            </p>
          </div>
          <div className="glass-card liquid-radius backdrop-blur-2xl p-8 shadow-figma-soft text-left">
            <h3 className="text-xl font-semibold mb-3">Interactive Visualizations</h3>
            <p className="text-slate-200">
              Explore maps, depth-time plots, and ARGO profiles in real time 
              through an intuitive dashboard.
            </p>
          </div>
          <div className="glass-card liquid-radius backdrop-blur-2xl p-8 shadow-figma-soft text-left">
            <h3 className="text-xl font-semibold mb-3">RAG + LLM Integration</h3>
            <p className="text-slate-200">
              Combines Retrieval-Augmented Generation with LLMs to translate 
              your queries into structured insights.
            </p>
          </div>
          <div className="glass-card liquid-radius backdrop-blur-2xl p-8 shadow-figma-soft text-left">
            <h3 className="text-xl font-semibold mb-3">Global Ocean Data</h3>
            <p className="text-slate-200">
              Built on ARGO float datasets with future support for gliders, 
              buoys, and satellite data.
            </p>
          </div>
        </div>

        {/* Closing */}
        <div className="glass-card liquid-radius backdrop-blur-2xl p-10 shadow-figma-soft">
          <h2 className="text-2xl font-semibold mb-4">The Future</h2>
          <p className="text-lg text-slate-200 leading-relaxed">
            FloatChat will evolve into a{" "}
            <span className="text-white font-semibold">
              unified platform for ocean intelligence
            </span>
            , enabling climate researchers, policymakers, and educators to 
            extract insights effortlessly, bridging the gap between{" "}
            <span className="text-white font-semibold">
              data and decision-making
            </span>.
          </p>
        </div>
      </section>
    </main>
  );
}
