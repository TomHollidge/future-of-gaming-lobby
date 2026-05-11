"use client";

import { motion } from "framer-motion";

export default function GaussianSplatViewer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-6 p-6 rounded-2xl border border-casino-gold/20 bg-gradient-to-br from-casino-gold/5 to-transparent"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-casino-gold/10 flex items-center justify-center flex-shrink-0">
          <span className="text-xl">🔬</span>
        </div>
        <div>
          <h4 className="text-sm font-bold text-text-primary flex items-center gap-2">
            Gaussian Splatting
            <span className="px-2 py-0.5 rounded-full bg-casino-gold/10 border border-casino-gold/30 text-casino-gold text-[10px] font-medium">
              Coming Soon
            </span>
          </h4>
          <p className="text-xs text-text-secondary mt-1 leading-relaxed">
            3D Gaussian Splatting captures photorealistic environments from camera footage —
            enabling real casino floors to be scanned and rendered as navigable 3D scenes in the browser.
            Combined with WebGPU, this technology can deliver photorealistic lobby environments
            at interactive framerates.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: "Capture", desc: "Multi-angle video scan of real casino" },
              { label: "Process", desc: "Generate 3D Gaussian point cloud" },
              { label: "Render", desc: "Real-time WebGPU splat rendering" },
            ].map((step, i) => (
              <div
                key={step.label}
                className="p-2 rounded-lg bg-lobby-card/50 border border-lobby-border"
              >
                <span className="text-[10px] text-casino-gold font-bold">
                  {i + 1}. {step.label}
                </span>
                <p className="text-[10px] text-text-muted mt-0.5">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
