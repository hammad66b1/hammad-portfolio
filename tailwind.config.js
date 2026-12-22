/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: 'var(--bg-ivory)',
        paper: 'var(--bg-ivory)',
        stone: 'var(--bg-stone)',
        vellum: 'var(--bg-stone)',
        surface: 'var(--bg-surface)',
        ink: 'var(--ink-navy)',
        muted: 'var(--ink-muted)',
        faint: 'var(--ink-faint)',
        rule: 'var(--border-rule)',
        accent: 'var(--periwinkle)',
        accentSoft: 'var(--periwinkle-soft)',
        sage: 'var(--sage)',
        sageSoft: 'var(--sage-soft)',
        amberMuted: 'var(--amber)',
        amberSoft: 'var(--amber-soft)',
        ok: 'var(--sage-deep)',
        okSoft: 'var(--sage-soft)',
        diffDel: 'var(--diff-del)',
        diffAdd: 'var(--diff-add)',
      },
      fontFamily: {
        sans: ['"Montserrat"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"Montserrat"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        bento: '1.5rem',
        panel: '1.25rem',
        soft: '0.875rem',
      },
      boxShadow: {
        soft: '0 8px 30px -16px rgba(32, 42, 58, 0.14)',
        card: '0 14px 40px -20px rgba(32, 42, 58, 0.16)',
        lift: '0 26px 60px -28px rgba(32, 42, 58, 0.22)',
      },
    },
  },
  plugins: [],
}
