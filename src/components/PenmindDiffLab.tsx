import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, RotateCcw, Sparkles, X } from 'lucide-react';
import { PENMIND_PRESETS } from '../data/lab';

export function PenmindDiffLab({ compact = false }: { compact?: boolean }) {
  const [presetId, setPresetId] = useState(PENMIND_PRESETS[0].id);
  const [status, setStatus] = useState<'review' | 'accepted' | 'rejected'>('review');

  const preset = PENMIND_PRESETS.find((p) => p.id === presetId) ?? PENMIND_PRESETS[0];

  const handleSelect = (id: string) => {
    setPresetId(id);
    setStatus('review');
  };

  return (
    <div className="bento-surface overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-6 py-4 rule-b bg-stone/35 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="font-semibold text-sm text-ink">
            Penmind Live Diff Preview
          </span>
        </div>
        <span className="font-mono text-[11px] text-faint">
          Office.js → Express → FastAPI → Ollama
        </span>
      </div>

      {/* Controls */}
      <div className="px-5 sm:px-6 py-3.5 rule-b flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {PENMIND_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                p.id === presetId
                  ? 'bg-ink text-ivory shadow-soft'
                  : 'bg-ivory rule-all text-muted hover:text-ink hover:border-accent/40'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              {p.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-accent">{preset.command}</span>
      </div>

      {/* Viewport */}
      <div className={`p-6 sm:p-7 ${compact ? 'min-h-[156px]' : 'min-h-[190px]'} flex flex-col justify-between gap-6`}>
        <AnimatePresence mode="wait">
          <motion.p
            key={`${preset.id}-${status}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-[16px] sm:text-[17px] leading-[1.7] font-medium text-ink"
          >
            {status === 'review' &&
              preset.tokens.map((tok, i) => {
                if (tok.type === 'del') {
                  return (
                    <span
                      key={i}
                      className="bg-diffDel text-[var(--diff-del-ink)] line-through decoration-[var(--diff-del-ink)]/60 px-1 rounded-md"
                    >
                      {tok.text}
                    </span>
                  );
                }
                if (tok.type === 'add') {
                  return (
                    <span
                      key={i}
                      className="bg-diffAdd text-ok px-1 rounded-md"
                    >
                      {tok.text}
                    </span>
                  );
                }
                return <span key={i}>{tok.text}</span>;
              })}

            {status === 'accepted' &&
              preset.tokens
                .filter((t) => t.type !== 'del')
                .map((t, i) => (
                  <span key={i} className={t.type === 'add' ? 'text-ok font-semibold' : ''}>
                    {t.text}
                  </span>
                ))}

            {status === 'rejected' &&
              preset.tokens
                .filter((t) => t.type !== 'add')
                .map((t, i) => <span key={i}>{t.text}</span>)}
          </motion.p>
        </AnimatePresence>

        {/* Actions */}
        <div className="pt-4 rule-t flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-muted">
            {status === 'review' && preset.note}
            {status === 'accepted' && 'Change committed to the active Word selection.'}
            {status === 'rejected' && 'Suggestion discarded — original draft preserved.'}
          </div>

          <div className="flex items-center gap-2">
            {status === 'review' ? (
              <>
                <button
                  onClick={() => setStatus('rejected')}
                  className="px-4 py-1.5 rounded-full rule-all text-xs font-medium flex items-center gap-1.5 hover:bg-diffDel hover:text-[var(--diff-del-ink)] transition-colors"
                >
                  <X className="w-3.5 h-3.5" /> Reject
                </button>
                <button
                  onClick={() => setStatus('accepted')}
                  className="px-4 py-1.5 rounded-full bg-ink text-ivory text-xs font-semibold flex items-center gap-1.5 hover:bg-accent transition-colors"
                >
                  <Check className="w-3.5 h-3.5" /> Accept Edit
                </button>
              </>
            ) : (
              <button
                onClick={() => setStatus('review')}
                className="px-4 py-1.5 rounded-full rule-all text-xs font-medium flex items-center gap-1.5 hover:bg-stone/60 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Re-open Diff
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
