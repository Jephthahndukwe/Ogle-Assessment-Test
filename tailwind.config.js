/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
       colors: {
        primary: "#4080F0",
        "primary-dark": "#2D6BD6",
        "dark-navy": "#1A2340",
        "text-secondary": "#6B7280",
        "bg-light": "#F8F9FB",
        "border-light": "#E5E7EB",
      },
      fontFamily: {
        'roboto': ['Roboto-Regular'],
        'roboto-black': ['Roboto-Black'],
        'roboto-bold': ['Roboto-Bold'],
        'roboto-medium': ['Roboto-Medium'],
        'roboto-light': ['Roboto-Light'],
        'roboto-thin': ['Roboto-Thin'],
        'roboto-italic': ['Roboto-Italic'],
        'roboto-bold-italic': ['Roboto-BoldItalic'],
      },
    },
  },
  plugins: [],
}