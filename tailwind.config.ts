import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080d",
          900: "#0b0d14",
          850: "#10121b",
          800: "#151824",
          700: "#1d2130",
          600: "#272c3d",
        },
        pulse: {
          pink: "#ff3d81",
          rose: "#ff7aa8",
          violet: "#8b5cf6",
          cyan: "#2dd4bf",
          amber: "#fbbf24",
          sky: "#38bdf8",
          lime: "#a3e635",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Segoe UI",
          "Malgun Gothic",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,61,129,0.25), 0 18px 50px -18px rgba(255,61,129,0.45)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 20% -10%, rgba(255,61,129,0.18), transparent 45%), radial-gradient(circle at 85% 0%, rgba(139,92,246,0.16), transparent 40%)",
      },
    },
  },
  plugins: [],
};

export default config;
