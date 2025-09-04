"use client";
import Hero from "../components/Hero";
import GlassCard from "../components/GlassCard";
import Footer from "../components/Footer";
import { motion, HTMLMotionProps } from "framer-motion";

const MotionDiv = motion.div as React.FC<
  HTMLMotionProps<"div"> & React.HTMLAttributes<HTMLDivElement>
>;

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Features & About Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard
            title="Explore ARGO data"
            desc="Query, visualize and compare float profiles with natural language"
          />
          <GlassCard
            title="RAG-powered chat"
            desc="LLM + vector search to convert questions into SQL and plots"
          />
          <GlassCard
            title="Scalable"
            desc="Postgres + Parquet + FAISS/Chroma storage for fast retrieval"
          />
        </div>

        {/* Why this design */}
        <MotionDiv
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 liquid-radius outline-1"
        >
          <h3 className="text-xl font-semibold mb-2">Why this design</h3>
          <p className="text-sm text-slate-300">
            Pixel-perfect glass UI, soft shadows, and a cinematic 3D background
            that puts user focus on the query experience.
          </p>
        </MotionDiv>

        {/* Impact of FloatChat */}
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-16 glass-card p-8 liquid-radius outline-1"
        >
          <h3 className="text-xl font-semibold mb-3">Impact of FloatChat</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            FloatChat democratizes access to oceanographic data, bridging the
            gap between raw datasets and actionable insights. Researchers,
            policymakers, educators, and environmentalists can now explore ARGO
            profiles effortlessly.
          </p>
        </MotionDiv>

        {/* Features / Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          <GlassCard
            title="Democratized Data Access"
            desc="Makes complex ARGO float data accessible to non-technical users through natural language queries."
          />
          <GlassCard
            title="Interactive Dashboards"
            desc="Visualize trajectories, depth-time plots, and parameter comparisons in real time."
          />
          <GlassCard
            title="Climate Research Support"
            desc="Provides key insights for studying global warming, ocean circulation, and ecosystem changes."
          />
          <GlassCard
            title="Future-Ready"
            desc="Designed to extend beyond ARGO data into gliders, buoys, BGC sensors, and satellite datasets."
          />
        </div>

        {/* Closing Statement */}
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-16 glass-card p-8 liquid-radius outline-1"
        >
          <h3 className="text-xl font-semibold mb-3">The Future of Ocean Data</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            With FloatChat, the future of ocean data exploration lies in{" "}
            <span className="text-white font-medium">conversation</span>. Whether
            you're a researcher, policymaker, or educator, our platform empowers
            you to ask questions and receive insights in real time.
          </p>
                    </MotionDiv>
                  </section>
            
                  <Footer />
                </>
              );
            }
