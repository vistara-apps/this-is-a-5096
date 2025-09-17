/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 95%)',
        accent: 'hsl(160, 80%, 45%)',
        border: 'hsl(220, 15%, 85%)',
        primary: 'hsl(210, 90%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(220, 15%, 25%)',
        textSecondary: 'hsl(220, 15%, 45%)',
        coral: {
          400: '#FF8A80',
          500: '#FF6B6B',
          600: '#FF5252'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.16)'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px'
      }
    },
  },
  plugins: [],
}