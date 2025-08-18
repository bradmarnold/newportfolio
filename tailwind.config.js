/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        "brand-yellow": {
          DEFAULT: "#FFC233",
          50: "#FFF3C2",
          600: "#E3A900"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.08)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          "2xl": "1120px"
        }
      }
    }
  },
  plugins: [],
}