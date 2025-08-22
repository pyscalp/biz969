/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Analyzing "cinta amarah cemburu" (love, anger, jealousy)
        // Suggesting a palette that balances intensity with sophistication.
        // Deep purples/blues for love/mystery, fiery reds/oranges for anger,
        // and perhaps muted greens/grays for jealousy or a sense of calm amidst chaos.
        primary: {
          light: '#818cf8', // Indigo-like, subtle intensity
          DEFAULT: '#6366f1', // Vibrant Indigo
          dark: '#4f46e5',  // Deeper Indigo
        },
        secondary: {
          light: '#fca5a3', // Light Rose/Coral for warmth
          DEFAULT: '#ef4444', // Fiery Red for passion/anger
          dark: '#b91c1c',  // Deep Crimson
        },
        accent: {
          light: '#a7f3d0', // Soft Green for balance/calm
          DEFAULT: '#34d399', // Emerald Green for growth/depth
          dark: '#065f46',  // Forest Green for stability
        },
        neutral: {
          light: '#e5e7eb', // Light Gray for backgrounds
          DEFAULT: '#9ca3af', // Medium Gray for text
          dark: '#374151',  // Dark Gray for contrast
        },
        background: '#ffffff', // White background for cleanliness
        surface: '#f9fafb',    // Very light gray for subtle variations
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif font
        serif: ['Merriweather', 'serif'], // For a touch of elegance if needed
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulse: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.8s ease-out forwards',
        slideUp: 'slideUp 0.8s ease-out forwards',
        pulse: 'pulse 2s infinite',
      },
      boxShadow: {
        'custom-card': '0 4px 10px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};