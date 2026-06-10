/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#a78bfa',
        accent: '#38bdf8',
        dark: '#0a0a0a',
        light: '#f5f5f5',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(48px, 8vw, 160px)',
      },
      spacing: {
        '18': '4.5rem',
      },
      boxShadow: {
        orbital: '0 0 15px rgba(255, 255, 255, 0.1)',
        cinematic: '0 9px 37px 0 rgba(0, 0, 0, 0.4), 0 84px 149px 0 rgba(0, 0, 0, 0.2), 0 233px 325px 0 rgba(0, 0, 0, 0.1)',
        glow: '0 0 25px rgba(59, 130, 246, 0.5), 0 0 45px rgba(59, 130, 246, 0.3), 0 0 65px rgba(59, 130, 246, 0.2)',
      },
      borderRadius: {
        '2xl': '1.3rem',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
        ping: {
          '75%, 100%': { transform: 'scale(2)', opacity: 0 },
        },
        loaderCircle: {
          '0%': { transform: 'rotate(90deg)', 'box-shadow': '0 6px 12px 0 #38bdf8 inset, 0 12px 18px 0 #005dff inset' },
          '50%': { transform: 'rotate(270deg)' },
          '100%': { transform: 'rotate(450deg)' },
        },
        loaderLetter: {
          '0%, 100%': { opacity: 0.4, transform: 'translateY(0)' },
          '20%': { opacity: 1, transform: 'scale(1.15)' },
        },
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        scanPulse: {
          '0%': { opacity: 0.75, transform: 'scaleY(1)' },
          '100%': { opacity: 1, transform: 'scaleY(1.03)' },
        },
        glitch: {
          '0%, 16%, 50%, 100%': { opacity: 1 },
          '15%, 99%': { opacity: 0.9 },
          '49%': { opacity: 0.8 },
        },
        'marquee-left': {
          '0%': { transform: 'translateX(-60%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(60%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        bgGlow: {
          '0%': { opacity: 0 },
          '40%': { opacity: 1 },
          '80%, 100%': { opacity: 0 },
        },
        'led-turn-off': {
          '0%': { 'box-shadow': 'inset 0 0 10px #ffdf4e, inset 0 0 20px #ffdf4e' },
          '25%': { 'box-shadow': 'inset 0 0 8px #ffdf4e, inset 0 0 16px #ffdf4e' },
          '50%': { 'box-shadow': 'inset 0 0 6px #ffdf4e, inset 0 0 12px #ffdf4e' },
          '75%': { 'box-shadow': 'inset 0 0 4px #ffdf4e, inset 0 0 8px #ffdf4e' },
          '85%': { 'box-shadow': 'inset 0 0 2px #ffdf4e, inset 0 0 4px #ffdf4e' },
          '95%': { 'box-shadow': 'inset 0 0 1px #ffdf4e, inset 0 0 2px #ffdf4e' },
          '100%': { 'box-shadow': 'none' },
        },
        'symbol-path': {
          '0%': { 'stroke-dashoffset': '-650' },
          '50%': { 'stroke-dashoffset': '0' },
          '100%': { 'stroke-dashoffset': '650' },
        },
        'symbol-circle': {
          '0%': { opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { opacity: 0 },
        },
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'loader-circle': 'loaderCircle 3s linear infinite',
        'loader-letter': 'loaderLetter 3s ease-in-out infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'scan-pulse': 'scanPulse 1.5s ease-in-out infinite',
        glitch: 'glitch 2s infinite',
        'marquee-left': 'marqueeLeft 15s linear infinite',
        'marquee-right': 'marqueeRight 15s linear infinite',
        'bg-glow': 'bgGlow 5s linear infinite',
        'led-turn-off': 'ledTurnOff 1.5s linear forwards',
        'symbol-path': 'symbolPath 4s linear infinite',
        'symbol-circle': 'symbolCircle 2s linear infinite',
      },
    },
  },
  plugins: [],
}