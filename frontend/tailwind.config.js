/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB', // Primary Blue / Dark Blue
          hover: '#1D4ED8',
        },
        secondary: {
          DEFAULT: '#3B82F6', // Secondary Blue
          hover: '#2563EB',
        },
        accent: {
          DEFAULT: '#60A5FA', // Accent Blue
          light: '#DBEAFE',
          soft: '#EFF6FF',
        },
        dark: {
          DEFAULT: '#0F172A', // Text Dark
          muted: '#64748B',  // Text Gray
        },
        light: {
          DEFAULT: '#FFFFFF',
          gray: '#F8FAFC',    // Soft Gray
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(37, 99, 235, 0.08), 0 2px 10px -1px rgba(37, 99, 235, 0.04)',
        'premium-hover': '0 10px 30px -5px rgba(37, 99, 235, 0.15), 0 5px 15px -2px rgba(37, 99, 235, 0.08)',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
