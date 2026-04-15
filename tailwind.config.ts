/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{vue,ts,js}',
    './components/**/*.{vue,ts,js}',
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo
        secondary: "#a855f7", // Purple
        accent: "#ec4899", // Pink
      },
    },
  },
  plugins: [(require as any)("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          "primary": "#059669", // emerald-600
          "secondary": "#0284c7", // sky-600
          "accent": "#f59e0b", // amber-500
          "neutral": "#3d4451",
          "base-100": "#ffffff",
          "info": "#3abff8",
          "success": "#36d399",
          "warning": "#fbbd23",
          "error": "#f87272",
        },
      },
    ],
    logs: false, // Clean up console
  },
}
