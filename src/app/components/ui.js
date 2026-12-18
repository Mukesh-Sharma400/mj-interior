"use client";

// Shared building blocks so every section uses the same widths, spacing,
// headings and buttons.

import Link from "next/link";
import styled, { css } from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 40px);
`;

export const Section = styled.section`
  padding: clamp(72px, 10vw, 128px) 0;
  ${({ $tone, theme }) =>
    $tone === "deep" &&
    css`
      background: ${theme.colors.paperDeep};
    `}
  ${({ $tone, theme }) =>
    $tone === "dark" &&
    css`
      background: ${theme.colors.ink};
      color: ${theme.colors.onDark};
    `}
`;

export const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.goldBright : theme.colors.goldDeep};

  &::before {
    content: "";
    width: 32px;
    height: 1px;
    background: currentColor;
  }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(38px, 5.4vw, 64px);
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDark : theme.colors.ink};

  em {
    font-style: italic;
    color: ${({ theme, $onDark }) =>
      $onDark ? theme.colors.goldBright : theme.colors.goldDeep};
  }
`;

export const Lead = styled.p`
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.75;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDarkMuted : theme.colors.muted};
  max-width: 60ch;
`;

// Eyebrow, title and lead text, stacked; `$center` centres them, `$split`
// puts the title and lead side by side on wide screens.
export const SectionHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: clamp(40px, 6vw, 64px);

  ${({ $center }) =>
    $center &&
    css`
      align-items: center;
      text-align: center;
      ${Lead} {
        margin: 0 auto;
      }
    `}

  ${({ $split }) =>
    $split &&
    css`
      @media (min-width: 960px) {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        align-items: end;
        column-gap: 64px;

        & > :first-child {
          grid-column: 1 / -1;
        }
      }
    `}
`;

const buttonStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 28px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.2s ease,
    box-shadow 0.25s ease;

  i {
    font-size: 1.1em;
    transition: transform 0.2s ease;
  }

  &:hover i.bi-arrow-right,
  &:hover i.bi-arrow-up-right {
    transform: translateX(3px);
  }

  &:active {
    transform: scale(0.98);
  }

  ${({ $size }) =>
    $size === "sm" &&
    css`
      min-height: 44px;
      padding: 0 20px;
      font-size: 14px;
    `}

  ${({ $block }) =>
    $block &&
    css`
      width: 100%;
    `}

  ${({ $variant = "dark", theme }) => {
    switch ($variant) {
      case "gold":
        return css`
          color: ${theme.colors.ink};
          background: ${theme.colors.gold};
          box-shadow: 0 12px 28px -12px rgba(201, 168, 76, 0.8);
          &:hover {
            background: ${theme.colors.goldBright};
          }
        `;
      case "ghost":
        return css`
          color: ${theme.colors.ink};
          border: 1.5px solid ${theme.colors.line};
          background: transparent;
          &:hover {
            border-color: ${theme.colors.ink};
          }
        `;
      case "ghostLight":
        return css`
          color: ${theme.colors.onDark};
          border: 1.5px solid rgba(250, 247, 241, 0.3);
          background: rgba(250, 247, 241, 0.04);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          &:hover {
            border-color: ${theme.colors.onDark};
          }
        `;
      case "whatsapp":
        return css`
          color: #fff;
          background: ${theme.colors.whatsapp};
          &:hover {
            filter: brightness(1.05);
            box-shadow: ${theme.shadows.md};
          }
        `;
      default:
        return css`
          color: ${theme.colors.onDark};
          background: ${theme.colors.ink};
          &:hover {
            background: ${theme.colors.inkSoft};
            box-shadow: ${theme.shadows.md};
          }
        `;
    }
  }}
`;

export const Button = styled.button.attrs((props) => ({
  type: props.type || "button",
}))`
  ${buttonStyles}
`;

export const ButtonLink = styled(Link)`
  ${buttonStyles}
`;

// Plain <a> for tel:, mailto: and external links
export const ButtonAnchor = styled.a`
  ${buttonStyles}
`;

// Rounded square holding a service icon
export const IconChip = styled.span`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size = 48 }) => $size}px;
  height: ${({ $size = 48 }) => $size}px;
  border-radius: ${({ $size = 48 }) => Math.round($size * 0.3)}px;
  font-size: ${({ $size = 48 }) => Math.round($size * 0.44)}px;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.goldBright : theme.colors.goldDeep};
  background: ${({ theme, $onDark }) =>
    $onDark ? "rgba(201, 168, 76, 0.12)" : theme.colors.goldSoft};
`;

export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDark : theme.colors.ink};
  background: ${({ theme, $onDark }) =>
    $onDark ? "rgba(250, 247, 241, 0.06)" : theme.colors.surface};
  border: 1px solid
    ${({ theme, $onDark }) =>
      $onDark ? theme.colors.lineDark : theme.colors.line};
`;
