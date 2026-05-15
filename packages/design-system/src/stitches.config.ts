import { createStitches } from "@stitches/react";
import type * as Stitches from "@stitches/react";
export type { VariantProps } from "@stitches/react";
import * as figma from "./__generated__/figma-design-tokens";

const spacing = {
  0: "0px",
  1: "1px",
  2: "2px",
  3: "4px",
  4: "6px",
  5: "8px",
  6: "10px",
  7: "12px",
  8: "14px",
  9: "16px",
  10: "20px",
  11: "24px",
  12: "28px",
  13: "32px",
  14: "36px",
  15: "40px",
  16: "44px",
  17: "48px",
  18: "56px",
  19: "64px",
  20: "80px",
  21: "96px",
  22: "112px",
  23: "128px",
  24: "144px",
  25: "160px",
  26: "176px",
  27: "192px",
  28: "208px",
  29: "224px",
  30: "240px",
  31: "256px",
  32: "288px",
  33: "320px",
  34: "384px",
  35: "448px",
};

// Renmat Studio Brand Colors
const renmatColors = {
  // Primary Brand Colors
  renmatRed: "#D90429",
  renmatRedDark: "#B80321",
  renmatRedLight: "#E61C3D",

  // Neutrals - Premium White/Gray Palette
  white: "#FFFFFF",
  softWhite: "#F7F7F8",
  softWhite2: "#F5F5F7",
  lightGray: "#E5E7EB",
  lightGray2: "#D9DCE0",
  mediumGray: "#A8AEB4",
  darkGray: "#6B7280",
  charcoal: "#18181B",
  charcoalDark: "#0F0F10",
  black: "#000000",

  // Semantic Status Colors
  successGreen: "#10B981",
  successGreenLight: "#D1F4E0",
  warningAmber: "#F59E0B",
  warningAmberLight: "#FEF3C7",
  dangerRed: "#EF4444",
  dangerRedLight: "#FEE2E2",
  infoBlue: "#3B82F6",
  infoBlueLight: "#DBEAFE",

  // Background Colors
  bgPanel: "#FFFFFF",
  bgPrimary: "#F7F7F8",
  bgSecondary: "#F5F5F7",
  bgHover: "#EFEFEF",
  bgActive: "#E5E7EB",
  bgDisabled: "#F9F9FB",
  bgOverlay: "rgba(15, 15, 16, 0.8)",
  bgTooltip: "#18181B",

  // Border Colors
  borderMain: "#E5E7EB",
  borderSubtle: "#F0F0F2",
  borderAccent: "#D90429",
  borderFocus: "#D90429",

  // Text Colors
  textPrimary: "#0F0F10",
  textSecondary: "#6B7280",
  textSubtle: "#A8AEB4",
  textDisabled: "#D9DCE0",
  textInverse: "#FFFFFF",
  textAccent: "#D90429",

  // Shadows - Premium, subtle
  shadowXs: "0px 1px 2px rgba(15, 15, 16, 0.05)",
  shadowSm: "0px 1px 3px rgba(15, 15, 16, 0.1), 0px 1px 2px rgba(15, 15, 16, 0.06)",
  shadowMd: "0px 4px 6px rgba(15, 15, 16, 0.1), 0px 2px 4px rgba(15, 15, 16, 0.06)",
  shadowLg: "0px 10px 15px rgba(15, 15, 16, 0.1), 0px 4px 6px rgba(15, 15, 16, 0.05)",
  shadowXl: "0px 20px 25px rgba(15, 15, 16, 0.1), 0px 8px 10px rgba(15, 15, 16, 0.04)",
};

const { styled, css, getCssText, globalCss, keyframes, config, reset } =
  createStitches({
    theme: {
      colors: {
        // Renmat Brand Colors
        ...renmatColors,
        
        // Maintain figma colors for compatibility
        ...figma.color,
      },
      fonts: {
        ...figma.fontFamilies,
        sans: figma.fontFamilies.inter,
        mono: figma.fontFamilies.robotoMono,
      },

      opacity: {
        1: "0.4",
      },
      spacing,
      sizes: {
        sidebarWidth: spacing[30],
        controlHeight: spacing[11],
      },
      /**
       * Use instead: textVariants / textStyles / <Text />
       */
      deprecatedFontSize: {
        1: "8px",
        2: "10px",
        3: "12px",
        // Legacy - don't use unless specified in Figma
        4: "14px",
        5: "19px",
        6: "21px",
        7: "27px",
        8: "35px",
        9: "59px",
      },

      borderRadius: {
        1: "1px",
        2: "2px",
        3: "3px",
        4: "4px",
        5: "5px",
        6: "6px",
        7: "8px",
        8: "10px",
        9: "12px",
        10: "14px",
        round: "50%",
        pill: "9999px",
      },
      zIndices: {
        max: "999",
      },
      easing: {
        easeOutQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
        easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
        easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
        easeIn: "cubic-bezier(0.4, 0, 1, 1)",
      },
      shadows: {
        ...figma.boxShadow,
        // Add Renmat premium shadows
        xs: renmatColors.shadowXs,
        sm: renmatColors.shadowSm,
        md: renmatColors.shadowMd,
        lg: renmatColors.shadowLg,
        xl: renmatColors.shadowXl,
      },

      // Semantic values
      panel: {
        padding: `${spacing[5]} ${spacing[7]}`,
        paddingInline: spacing[7],
        paddingBlock: spacing[5],
      },
    },
    media: {
      tablet: "(min-width: 768px)",
      hover: "(any-hover: hover)",
    },
    utils: {
      p: (value: Stitches.PropertyValue<"padding">) => ({
        padding: value,
      }),
      pt: (value: Stitches.PropertyValue<"paddingTop">) => ({
        paddingTop: value,
      }),
      pr: (value: Stitches.PropertyValue<"paddingRight">) => ({
        paddingRight: value,
      }),
      pb: (value: Stitches.PropertyValue<"paddingBottom">) => ({
        paddingBottom: value,
      }),
      pl: (value: Stitches.PropertyValue<"paddingLeft">) => ({
        paddingLeft: value,
      }),
      px: (value: Stitches.PropertyValue<"paddingLeft">) => ({
        paddingInline: value,
      }),
      py: (value: Stitches.PropertyValue<"paddingTop">) => ({
        paddingBlock: value,
      }),

      m: (value: Stitches.PropertyValue<"margin">) => ({
        margin: value,
      }),
      mt: (value: Stitches.PropertyValue<"marginTop">) => ({
        marginTop: value,
      }),
      mr: (value: Stitches.PropertyValue<"marginRight">) => ({
        marginRight: value,
      }),
      mb: (value: Stitches.PropertyValue<"marginBottom">) => ({
        marginBottom: value,
      }),
      ml: (value: Stitches.PropertyValue<"marginLeft">) => ({
        marginLeft: value,
      }),
      mx: (value: Stitches.PropertyValue<"marginLeft">) => ({
        marginInline: value,
      }),
      my: (value: Stitches.PropertyValue<"marginTop">) => ({
        marginBlock: value,
      }),

      userSelect: (value: Stitches.PropertyValue<"userSelect">) => ({
        WebkitUserSelect: value,
        userSelect: value,
      }),

      size: (value: Stitches.PropertyValue<"width">) => ({
        width: value,
        height: value,
      }),

      appearance: (value: Stitches.PropertyValue<"appearance">) => ({
        WebkitAppearance: value,
        appearance: value,
      }),
      backgroundClip: (value: Stitches.PropertyValue<"backgroundClip">) => ({
        WebkitBackgroundClip: value,
        backgroundClip: value,
      }),
    },
  });

type VariblesValues = typeof config.theme;

type VariblesNames = {
  [GroupKey in keyof VariblesValues]: {
    [VariableKey in keyof VariblesValues[GroupKey]]: string;
  };
};

const toVariblesNames = (values: VariblesValues): VariblesNames => {
  const result: Record<string, Record<string, string>> = {};
  for (const groupKey in values) {
    const group = values[groupKey as keyof VariblesValues];
    const groupResult: Record<string, string> = {};
    for (const variableKey in group) {
      groupResult[variableKey] = `$${groupKey}$${variableKey}`;
    }
    result[groupKey] = groupResult;
  }
  return result as VariblesNames;
};

export const theme = toVariblesNames(config.theme);

export const rawTheme = config.theme;

export type CSS = Stitches.CSS<typeof config>;

export { styled, css, globalCss, keyframes, config };

export const flushCss = () => {
  const css = getCssText();
  reset();
  return css;
};
