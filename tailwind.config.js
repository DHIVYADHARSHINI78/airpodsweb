// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }



// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        rotateOnce: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-180deg)" }, // anticlockwise
        },
      },
      animation: {
        "rotate-once": "rotateOnce 5s ease-in-out 1", // runs once
      },
    },
  },
  plugins: [],
};
