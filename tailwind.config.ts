import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        mythos: {
          bg: {
            primary: "#0D0D14",
            secondary: "#16161F",
            tertiary: "#1C1C28",
            base: "#0D0D14",
            surface: "#16161F",
            elevated: "#1C1C28",
            muted: "#1C1C28",
            button: "#1C1C28",
            option: "#16161F",
          },
          text: {
            primary: "#FFFFFF",
            secondary: "#B8B8C8",
            muted: "#6E6E82",
            subtle: "#6E6E82",
            dim: "#6E6E82",
            placeholder: "#6E6E82",
            tertiary: "#6E6E82",
          },
          accent: {
            gold: "#C9A84C",
            contrast: "#0D0D14",
            egyptian: "#C9A84C",
            norse: "#6B8FB5",
            greek: "#D4A574",
            roman: "#B87333",
          },
          border: {
            primary: "rgba(201,168,76,0.08)",
            secondary: "#2E281F",
            tab: "rgba(201,168,76,0.12)",
          },
          overlay: {
            scrim: "rgba(8,7,6,0.62)",
            scrimLight: "rgba(0,0,0,0.14)",
            scrimHeavy: "rgba(0,0,0,0.64)",
            buttonGhost: "rgba(255,255,255,0.06)",
          },
          gradient: {
            defaultStart: "#6B573D",
            defaultMid: "#4A3D2C",
            defaultEnd: "#2E2418",
            egyptianStart: "#8F6D3F",
            egyptianMid: "#5E4A2E",
            egyptianEnd: "#3B2E1F",
            norseStart: "#5E6575",
            norseMid: "#444D5A",
            norseEnd: "#2A2F3A",
            greekStart: "#4D5B73",
            greekMid: "#3A475C",
            greekEnd: "#2A3244",
            romanStart: "#6D5252",
            romanMid: "#503C3C",
            romanEnd: "#352425",
          },
        },
      },
      fontFamily: {
        heading: ["Georgia", "Times New Roman", "serif"],
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
      fontSize: {
        "app-12": "12px",
        "app-13": "13px",
        "app-14": "14px",
        "app-15": "15px",
        "app-16": "16px",
        "app-17": "17px",
        "app-18": "18px",
        "app-20": "20px",
        "app-21": "21px",
        "app-22": "22px",
        "app-24": "24px",
        "app-26": "26px",
        "app-28": "28px",
        "app-32": "32px",
        "app-34": "34px",
        "app-36": "36px",
        "app-40": "40px",
      },
      lineHeight: {
        "app-21": "21px",
        "app-22": "22px",
        "app-24": "24px",
        "app-28": "28px",
      },
      letterSpacing: {
        "app-05": "0.5px",
        "app-06": "0.6px",
        "app-10": "1px",
        "app-12": "1.2px",
        "app-20": "2px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 8px 16px rgba(0,0,0,0.24)",
      },
      keyframes: {
        "section-fade": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "screen-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "section-fade": "section-fade 350ms cubic-bezier(0.33, 1, 0.68, 1) both",
        "screen-fade": "screen-fade 250ms cubic-bezier(0.65, 0, 0.35, 1) both",
      },
      transitionDuration: {
        press: "120ms",
      },
      scale: {
        press: "0.97",
      },
    },
  },
};

export default config;
