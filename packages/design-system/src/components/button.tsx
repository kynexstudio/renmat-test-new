/**
 * Implementation of the "Button" component from:
 * https://www.figma.com/file/sfCE7iLS0k25qCxiifQNLE/%F0%9F%93%9A-Webstudio-Library?node-id=4%3A2709
 *
 * Renmat Studio - Premium Button Styling
 */

import {
  forwardRef,
  type Ref,
  type ComponentProps,
  type ReactNode,
} from "react";
import { textVariants } from "./text";
import { css, styled, theme, type CSS } from "../stitches.config";
import { LoadingDotsIcon } from "@webstudio-is/icons";
import { Flex } from "./flex";

const colors = [
  "primary",
  "destructive",
  "positive",
  "neutral",
  "ghost",
  "dark",
  "gradient",
  "neutral-destructive",
  "dark-ghost",
] as const;

type ButtonColor = (typeof colors)[number];

type ButtonState = "auto" | "hover" | "focus" | "pressed" | "pending";

// Renmat Studio color mappings
const backgrounds: Record<ButtonColor, string> = {
  primary: theme.colors.renmatRed,
  neutral: theme.colors.softWhite2,
  "neutral-destructive": theme.colors.softWhite2,
  destructive: theme.colors.dangerRed,
  positive: theme.colors.successGreen,
  ghost: "transparent",
  dark: theme.colors.charcoal,
  gradient: `linear-gradient(135deg, ${theme.colors.renmatRed}, #B80321)`,
  "dark-ghost": "transparent",
};

const foregrounds: Record<ButtonColor, string> = {
  primary: theme.colors.white,
  destructive: theme.colors.white,
  "neutral-destructive": theme.colors.charcoal,
  positive: theme.colors.white,
  neutral: theme.colors.charcoal,
  ghost: theme.colors.charcoal,
  dark: theme.colors.white,
  gradient: theme.colors.white,
  "dark-ghost": theme.colors.charcoal,
};

const perColorStyle = (variant: ButtonColor) => ({
  background: backgrounds[variant],
  color: foregrounds[variant],
  border: `1px solid ${
    variant === "ghost" ? theme.colors.borderMain : "transparent"
  }`,

  "&[data-state=auto]:hover, &[data-state=hover]": {
    color: foregrounds[variant],
    background:
      variant === "gradient"
        ? `linear-gradient(135deg, #B80321, #970218)`
        : variant === "ghost"
        ? theme.colors.bgHover
        : variant === "dark-ghost"
        ? theme.colors.bgHover
        : `${
            variant === "primary"
              ? theme.colors.renmatRedDark
              : variant === "destructive"
              ? "#DC2020"
              : variant === "positive"
              ? "#059669"
              : variant === "neutral"
              ? theme.colors.lightGray
              : variant === "dark"
              ? theme.colors.charcoalDark
              : backgrounds[variant]
          }`,
    border: variant === "ghost" ? `1px solid ${theme.colors.borderSubtle}` : undefined,
    boxShadow: variant !== "ghost" && variant !== "dark-ghost" ? theme.colors.shadowSm : undefined,
  },

  "&[data-state=auto]:focus-visible, &[data-state=focus]": {
    color: foregrounds[variant],
    outline: `2px solid ${theme.colors.renmatRed}`,
    outlineOffset: "2px",
  },

  "&[data-state=auto]:active, &[data-state=pressed]": {
    color: foregrounds[variant],
    background:
      variant === "gradient"
        ? `linear-gradient(135deg, #970218, #7A0114)`
        : variant === "primary"
        ? theme.colors.renmatRedDark
        : variant === "destructive"
        ? "#C71F1F"
        : variant === "positive"
        ? "#047857"
        : variant === "dark"
        ? theme.colors.charcoalDark
        : backgrounds[variant],
  },

  "&:disabled:not([data-state=pending]), &[data-state=disabled], &[aria-disabled=true], &[aria-disabled=true]:hover, &[aria-disabled=true]:visited":
    {
      background: theme.colors.bgDisabled,
      color: theme.colors.textDisabled,
      border: `1px solid ${theme.colors.borderSubtle}`,
      cursor: "not-allowed",
      opacity: "0.6",
    },

  "&[data-state=pending]": {
    cursor: "wait",
  },
});

export const buttonStyle = css({
  all: "unset",
  boxSizing: "border-box",
  minWidth: 0,
  display: "inline-grid",
  gridAutoFlow: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing[2],
  padding: `0 ${theme.spacing[4]}`,
  height: theme.sizes.controlHeight,
  borderRadius: theme.borderRadius[6],
  whiteSpace: "nowrap",
  fontWeight: "500",
  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",

  variants: {
    color: {
      primary: perColorStyle("primary"),
      destructive: perColorStyle("destructive"),
      "neutral-destructive": perColorStyle("neutral-destructive"),
      positive: perColorStyle("positive"),
      neutral: perColorStyle("neutral"),
      ghost: perColorStyle("ghost"),
      dark: perColorStyle("dark"),
      gradient: perColorStyle("gradient"),
      "dark-ghost": perColorStyle("dark-ghost"),
    },
  },

  defaultVariants: {
    color: "primary",
  },
});

const TextContainer = styled("span", textVariants.labels, {
  padding: `0 ${theme.spacing[2]}`,
  overflow: "hidden",
  textOverflow: "ellipsis",
  position: "relative",
  variants: {
    // "hidden" is used to hide the text when the button is in a pending state but preserving the button size
    hidden: {
      true: {
        visibility: "hidden",
      },
    },
  },
});

type ButtonProps = {
  state?: ButtonState;
  color?: ButtonColor;

  // We don't want all the noise from StyledButton,
  // so we're cherry-picking just the props we need
  css?: CSS;

  // prefix/suffix are primarily for Icons
  // this is a replacement for icon/icon-left/icon-right in Figma
  prefix?: ReactNode;
  suffix?: ReactNode;

  // might be set when <Button> is asChild
  "data-state"?: string;
} & Omit<ComponentProps<"button">, "prefix">;

export const Button = forwardRef(
  (
    {
      disabled,
      state,
      prefix,
      suffix,
      children,
      "data-state": dataState,
      className,
      css,
      color,
      ...restProps
    }: ButtonProps,
    ref: Ref<HTMLButtonElement>
  ) => {
    // when button is used as a trigger for something that opens
    // <SomeTrigger asChild><Button /></SomeTrigger>
    let finalState = dataState === "open" ? "pressed" : undefined;

    // "state" wins over "data-state"
    if (state !== undefined) {
      finalState = state;
    }

    // "disabled" wins over everything
    if (disabled) {
      finalState = "disabled";
    }

    return (
      <button
        {...restProps}
        disabled={disabled || state === "pending"}
        data-state={finalState ?? "auto"}
        ref={ref}
        className={buttonStyle({ color, className, css })}
      >
        {prefix}
        {children && (
          <TextContainer hidden={state === "pending"}>
            {children}
            {state === "pending" && (
              <Flex
                css={{
                  position: "absolute",
                  inset: 0,
                  visibility: "visible",
                  pointerEvents: "none",
                }}
                justify={"center"}
                align={"center"}
              >
                <LoadingDotsIcon size={28} fill="currentColor" />
              </Flex>
            )}
          </TextContainer>
        )}

        {suffix}
      </button>
    );
  }
);
Button.displayName = "Button";
