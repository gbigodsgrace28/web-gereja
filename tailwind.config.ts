import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f2548',
        'primary-dark': '#08172e',
        gold: '#d4a843',
        'gold-light': '#e8c96a',
        'gold-dark': '#b8922f',
        accent: '#d4a843',
        surface: '#f8fafc',
      },
    },
  },
  plugins: [],
}

export default config
