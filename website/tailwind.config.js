/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--color-background) / <alpha-value>)",
        foreground: "hsl(var(--color-foreground) / <alpha-value>)",
        surface: "hsl(var(--color-surface) / <alpha-value>)",
        "surface-2": "hsl(var(--color-surface-2) / <alpha-value>)",
        border: "hsl(var(--color-border) / <alpha-value>)",
        primary: "hsl(var(--color-primary) / <alpha-value>)",
        secondary: "hsl(var(--color-secondary) / <alpha-value>)",
        accent: "hsl(var(--color-accent) / <alpha-value>)",
        success: "hsl(var(--color-success) / <alpha-value>)",
        warning: "hsl(var(--color-warning) / <alpha-value>)",
        error: "hsl(var(--color-error) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Instrument Serif", "ui-serif", "serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 6vw, 5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        soft: "0 18px 60px rgb(15 23 42 / 0.08)",
        glow: "0 0 0 1px hsl(var(--color-primary) / 0.25), 0 8px 40px -8px hsl(var(--color-primary) / 0.45)",
        "glow-lg": "0 0 0 1px hsl(var(--color-primary) / 0.2), 0 24px 80px -12px hsl(var(--color-primary) / 0.55)",
        "glow-secondary": "0 0 0 1px hsl(var(--color-secondary) / 0.25), 0 8px 40px -8px hsl(var(--color-secondary) / 0.45)",
        "inner-glow": "inset 0 1px 0 0 rgb(255 255 255 / 0.06)",
      },
      backgroundImage: {
        "gradient-accent": "linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))",
        "gradient-triple": "linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)), hsl(var(--color-accent)))",
        "gradient-radial": "radial-gradient(circle at center, var(--tw-gradient-stops))",
        "grid-pattern":
          "linear-gradient(hsl(var(--color-border) / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--color-border) / 0.5) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(2%, -3%) scale(1.05)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-3%, 4%) scale(1.08)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 hsl(var(--color-success) / 0.5)" },
          "50%": { opacity: "0.85", boxShadow: "0 0 0 6px hsl(var(--color-success) / 0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "aurora-1": {
          "0%, 100%": { transform: "translate(-10%, -10%) rotate(0deg)" },
          "33%": { transform: "translate(10%, -20%) rotate(120deg)" },
          "66%": { transform: "translate(-5%, 10%) rotate(240deg)" },
        },
        "aurora-2": {
          "0%, 100%": { transform: "translate(10%, 10%) rotate(0deg)" },
          "33%": { transform: "translate(-10%, 20%) rotate(-120deg)" },
          "66%": { transform: "translate(5%, -10%) rotate(-240deg)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.6s ease both",
        "scale-in": "scale-in 0.4s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 9s ease-in-out infinite",
        "float-slow": "float-slow 13s ease-in-out infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-glow": "pulse-glow 2.2s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
        "aurora-1": "aurora-1 20s ease-in-out infinite",
        "aurora-2": "aurora-2 25s ease-in-out infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
