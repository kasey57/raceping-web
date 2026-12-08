/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#e10600',
        carbon: '#0a0f1e',
        panel: '#101b30',
        // Discord brand blurple for the invite button, and the dark chat background behind screenshots.
        discord: {
          DEFAULT: '#5865f2',
          hover: '#4752c4',
          ring: '#aab8e8',
          surface: '#17181c',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
