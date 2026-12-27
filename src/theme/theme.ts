import { createTheme } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";

export const colors = {
  background: "#f1f3e0",
  backgroundAlt: "#d2dcb6",
  text: "#778873",
  accent: "#a1bc98",
  successBg: "#dff0d8",
  errorBg: "#f2dede",
  errorText: "#d32f2f",
} as const;

export const cssVariables = {
  "--background-primary": colors.background,
  "--background-secondary": colors.backgroundAlt,
  "--text-primary": colors.text,
  "--text-secondary": colors.accent,
  "--accent-primary": colors.accent,
  "--accent-secondary": colors.text,
  "--input-field-primary": colors.accent,
  "--button-primary-text": colors.background,
  "--success-bg": colors.successBg,
  "--error-bg": colors.errorBg,
  "--error-text": colors.errorText,
};

export const theme = createTheme({
  palette: {
    primary: { main: colors.accent, contrastText: colors.background },
    secondary: { main: colors.text, contrastText: colors.background },
    background: { default: colors.background, paper: colors.background },
    text: { primary: colors.text, secondary: colors.accent },
    error: { main: colors.errorText, light: colors.errorBg },
  },
  typography: {
    fontFamily: '"Roboto", system-ui, Avenir, Helvetica, Arial, sans-serif',
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        input: {
          color: colors.accent,
          "&::placeholder": { color: colors.accent, opacity: 1 },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: { root: { color: colors.accent } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: colors.accent },
        root: {
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.accent,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: { icon: { color: colors.accent } },
    },
    MuiPickersInputBase: {
      styleOverrides: { sectionContent: { color: colors.accent } },
    },
    MuiPickersOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: colors.accent },
        root: {
          "&:hover .MuiPickersOutlinedInput-notchedOutline": {
            borderColor: colors.accent,
          },
        },
      },
    },
    MuiPickersTextField: {
      styleOverrides: {
        root: { "& .MuiSvgIcon-root": { color: colors.accent } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundColor: colors.background, color: colors.text },
      },
    },
  },
});
