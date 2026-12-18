"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { Container, Lead } from "./ui";
import heroBackground from "#/hero-background.webp";

// Dark banner at the top of every inner page: breadcrumb, title, intro text,
// and optional extra content (`children`) such as jump links.
export const PageHeader = ({
  title,
  description,
  image = heroBackground,
  children,
}) => {
  return (
    <Wrapper>
      <Backdrop src={image} alt="" fill priority sizes="100vw" />
      <Container>
        <Breadcrumb aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <i className="bi bi-chevron-right" aria-hidden="true" />
          <span aria-current="page">{title}</span>
        </Breadcrumb>
        <Title data-aos="fade-up">{title}</Title>
        {description && (
          <Lead $onDark data-aos="fade-up" data-aos-delay="80">
            {description}
          </Lead>
        )}
        {children}
      </Container>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(64px, 10vw, 136px) 0 clamp(52px, 7vw, 96px);
  background: ${({ theme }) => theme.colors.ink};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(
        60% 90% at 100% 0%,
        rgba(201, 168, 76, 0.28),
        transparent 60%
      ),
      linear-gradient(90deg, rgba(28, 22, 18, 0.95) 20%, rgba(28, 22, 18, 0.72));
  }

  ${Lead} {
    max-width: 62ch;
  }
`;

const Backdrop = styled(Image)`
  z-index: -2;
  object-fit: cover;
`;

const Breadcrumb = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.onDarkMuted};

  i {
    font-size: 10px;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.goldBright};
  }
  span {
    color: ${({ theme }) => theme.colors.goldBright};
  }
`;

const Title = styled.h1`
  margin-bottom: 18px;
  font-size: clamp(52px, 8vw, 96px);
  color: ${({ theme }) => theme.colors.onDark};
`;
