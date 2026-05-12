/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        secondary: '#111111',
        text: '#F5F5F5',
        accent: '#C2A878',
        muted: '#7A7A7A',
      },
      fontFamily: {
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
        'cairo': ['Cairo', 'sans-serif'],
        'ibm-plex-arabic': ['IBM Plex Sans Arabic', 'sans-serif'],
        'satoshi': ['Satoshi', 'sans-serif'],
        'neue-montreal': ['Neue Montreal', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
