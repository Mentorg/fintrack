import { createContext, useState, useMemo, useCallback } from "react";
import { createTheme } from "@mui/material/styles";

/**
 * Studio Calanque palette.
 *
 * Drawn from the calanques themselves: deep sea navy, turquoise water,
 * limestone cliffs, pine green and a terracotta sunset.
 */
export const tokens = (mode: "dark" | "light") => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#e6e3dd",
          200: "#c9c5bc",
          300: "#aaa69c",
          400: "#8b877d",
          500: "#6d695f",
          600: "#57534b",
          700: "#413e38",
          800: "#2b2926",
          900: "#161513",
        },
        // Deep sea — page and surface colours.
        primary: {
          100: "#d3dee4",
          200: "#a7bdc9",
          300: "#7b9cae",
          400: "#123448",
          500: "#0b2333",
          600: "#091b28",
          700: "#07141e",
          800: "#040d14",
          900: "#02070a",
        },
        // Pine green — positive figures, secondary actions.
        greenAccent: {
          100: "#d7f0e7",
          200: "#afe1cf",
          300: "#86d3b7",
          400: "#5ec49f",
          500: "#36b587",
          600: "#2b916c",
          700: "#206d51",
          800: "#164836",
          900: "#0b241b",
        },
        // Terracotta — warnings and negative figures.
        redAccent: {
          100: "#f6e0d8",
          200: "#edc1b1",
          300: "#e3a28b",
          400: "#da8364",
          500: "#d1643d",
          600: "#a75031",
          700: "#7d3c25",
          800: "#542818",
          900: "#2a140c",
        },
        // Turquoise water — highlights, links, active navigation.
        blueAccent: {
          100: "#d5f3f4",
          200: "#abe7e9",
          300: "#81dbde",
          400: "#57cfd3",
          500: "#2dc3c8",
          600: "#249ca0",
          700: "#1b7578",
          800: "#124e50",
          900: "#092728",
        },
      }
    : {
        grey: {
          100: "#161513",
          200: "#2b2926",
          300: "#413e38",
          400: "#57534b",
          500: "#6d695f",
          600: "#8b877d",
          700: "#aaa69c",
          800: "#c9c5bc",
          900: "#e6e3dd",
        },
        // Limestone — surfaces sit on a warm off-white page.
        primary: {
          100: "#0b2333",
          200: "#123448",
          300: "#1a465f",
          400: "#faf7f1",
          500: "#e2dccf",
          600: "#43555f",
          700: "#72808a",
          800: "#a1abb2",
          900: "#0b2333",
        },
        greenAccent: {
          100: "#0b241b",
          200: "#164836",
          300: "#206d51",
          400: "#2b916c",
          500: "#36b587",
          600: "#5ec49f",
          700: "#86d3b7",
          800: "#afe1cf",
          900: "#d7f0e7",
        },
        redAccent: {
          100: "#2a140c",
          200: "#542818",
          300: "#7d3c25",
          400: "#a75031",
          500: "#d1643d",
          600: "#da8364",
          700: "#e3a28b",
          800: "#edc1b1",
          900: "#f6e0d8",
        },
        blueAccent: {
          100: "#092728",
          200: "#124e50",
          300: "#1b7578",
          400: "#249ca0",
          500: "#2dc3c8",
          600: "#57cfd3",
          700: "#81dbde",
          800: "#abe7e9",
          900: "#d5f3f4",
        },
      }),
});

/**
 * Categorical series colours for charts, in the order they should be used.
 * Chosen to stay legible on both the limestone and the deep-sea surfaces.
 */
export const chartPalette = [
  "#2dc3c8", // turquoise water
  "#36b587", // pine
  "#d1643d", // terracotta
  "#e0b877", // sand
  "#1b7578", // deep teal
  "#7b9cae", // sea slate
];

/** Body copy and figures. */
const body = ["Hanken Grotesk", "Helvetica Neue", "Arial", "sans-serif"].join(
  ","
);

/** Display face used for page and section headings. */
const display = ["Fraunces", "Georgia", "serif"].join(",");

export const themeSettings = (mode: "dark" | "light") => {
  const colors = tokens(mode);

  return {
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 933,
        lg: 1200,
        xl: 1536,
      }
    },
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            primary: {
              main: colors.primary[500],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            success: {
              main: colors.greenAccent[500],
            },
            error: {
              main: colors.redAccent[500],
            },
            info: {
              main: colors.blueAccent[400],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[500],
            },
          }
        : {
            primary: {
              main: colors.primary[100],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            success: {
              main: colors.greenAccent[400],
            },
            error: {
              main: colors.redAccent[500],
            },
            info: {
              main: colors.blueAccent[300],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#f1ece3",
            },
          }),
    },
    typography: {
      fontFamily: body,
      fontSize: 12,
      h1: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 40,
        "@media (max-width:1399.98px)": {
          fontSize: 40,
        },
        "@media (max-width:1199.98px)": {
          fontSize: 40,
        },
        "@media (max-width:991.98px)": {
          fontSize: 40,
        },
        "@media (max-width:767.98px)": {
          fontSize: 36,
        },
        "@media (max-width:575.98px)": {
          fontSize: 32,
        },
      },
      h2: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 32,
      },
      h3: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 24,
        "@media (max-width:1399.98px)": {
          fontSize: 24,
        },
        "@media (max-width:1199.98px)": {
          fontSize: 24,
        },
        "@media (max-width:991.98px)": {
          fontSize: 24,
        },
        "@media (max-width:767.98px)": {
          fontSize: 20,
        },
        "@media (max-width:575.98px)": {
          fontSize: 16,
        },
      },
      h4: {
        fontFamily: body,
        fontSize: 20,
        "@media (max-width:1399.98px)": {
          fontSize: 20,
        },
        "@media (max-width:1199.98px)": {
          fontSize: 20,
        },
        "@media (max-width:991.98px)": {
          fontSize: 20,
        },
        "@media (max-width:767.98px)": {
          fontSize: 16,
        },
        "@media (max-width:575.98px)": {
          fontSize: 14,
        },
      },
      h5: {
        fontFamily: body,
        fontSize: 16,
        "@media (max-width:1399.98px)": {
          fontSize: 16,
        },
        "@media (max-width:1199.98px)": {
          fontSize: 16,
        },
        "@media (max-width:991.98px)": {
          fontSize: 16,
        },
        "@media (max-width:767.98px)": {
          fontSize: 14,
        },
        "@media (max-width:575.98px)": {
          fontSize: 12,
        },
      },
      h6: {
        fontFamily: body,
        fontSize: 14,
        "@media (max-width:1399.98px)": {
          fontSize: 14,
        },
        "@media (max-width:1199.98px)": {
          fontSize: 14,
        },
        "@media (max-width:991.98px)": {
          fontSize: 14,
        },
        "@media (max-width:767.98px)": {
          fontSize: 12,
        },
        "@media (max-width:575.98px)": {
          fontSize: 12,
        },
      },
    },
  };
};

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = (initialMode: string) => {
  const [mode, setMode] = useState<"dark" | "light">(
    initialMode as "dark" | "light"
  );
  const toggleColorMode = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return { theme, toggleColorMode };
};
