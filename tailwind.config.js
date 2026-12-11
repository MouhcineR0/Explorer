/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ECF4F8",
          100: "#D3E6F0",
          300: "#7BAFCA",
          500: "#2F6D8E",
          700: "#184A67",
          900: "#0F3D5E",
        },
        accent: {
          100: "#FFE4CF",
          300: "#FDBA74",
          500: "#F97316",
          700: "#C2410C",
        },
        sand: {
          50: "#FCFBF8",
          100: "#F8F5F0",
          200: "#EEE8DD",
        },
      },
      boxShadow: {
        soft: "0 10px 20px rgba(15, 61, 94, 0.08)",
      },
      borderRadius: {
        xl2: "20px",
      },
    },
  },
  plugins: [],
}
