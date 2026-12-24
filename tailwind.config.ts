import type { Config } from 'tailwindcss';

// Colours of the logo. The old names stay so nothing breaks.
const config: Config = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'primary-green': '#009A56',
        'royal-blue': '#00663A',
        'bright-green': '#009A56',
        'gold-yellow': '#F5DD38',
      },
    },
  },
  plugins: [],
};

export default config;
