import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ArchNode } from '../data/projects';

export function ArchitectureExplorer({ nodes }: { nodes: ArchNode[] }) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? '');
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="bento-surface overflow-hidden">
      <div className="px-6 py-4 rule-b bg-stone/35 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-sm text-ink">
          System Architecture — Select any layer
        </span>
        <span className="font-mono text-[11px] text-faint">
          {nodes.length} Components
        </span>
      </div>

      {/* Node Flow */}
      <div className="p-5 sm:p-6 overflow-x-auto">
        <div className="flex items-stretch gap-2 min-w-[880px] lg:min-w-0">
          {nodes.map((node, idx) => {
            const isSelected = node.id === selected.id;
            return (
              <div key={node.id} className="flex items-center gap-2 flex-1 min-w-0">
                <button
                  onClick={() => setSelectedId(node.id)}
                  className={`text-left w-full h-full p-3.5 rounded-2xl flex flex-col justify-between transition-all min-w-0 ${
                    isSelected
                      ? 'bg-ink text-ivory shadow-card'
                      : 'bg-ivory rule-all hover:border-accent/45 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 mb-2.5">
                    <span
                      className={`font-mono text-[9.5px] uppercase tracking-[0.1em] whitespace-nowrap truncate ${
                        isSelected ? 'text-accent' : 'text-faint'
                      }`}
                    >
                      0{idx + 1} · {node.layer}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? 'bg-accent' : 'bg-stone'
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-[13px] leading-snug truncate">
                      {node.label}
                    </div>
                    <div
                      className={`font-mono text-[10.5px] mt-1 truncate ${
                        isSelected ? 'text-ivory/70' : 'text-muted'
                      }`}
                    >
                      {node.sublabel}
                    </div>
                  </div>
                </button>
                {idx < nodes.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-faint shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Inspector */}
      <div className="px-6 py-6 rule-t bg-ivory/70">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
          >
            <div className="md:col-span-4 space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                {selected.protocol}
              </div>
              <div className="font-bold text-2xl tracking-[-0.02em] text-ink">
                {selected.label}
              </div>
            </div>
            <div className="md:col-span-8 space-y-3">
              <p className="text-sm text-muted leading-relaxed">{selected.details}</p>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full rule-all bg-surface font-mono text-[11px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
