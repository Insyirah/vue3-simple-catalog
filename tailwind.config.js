/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
  "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#476EAE', // main primary
          light: '#3B82F6',   // optional lighter shade
          dark: '#1E40AF',    // optional darker shade
        },
        secondary:{
          default:'#48B3AF'
        }
      },
    },
  },
  plugins: [
    
  ],
}

