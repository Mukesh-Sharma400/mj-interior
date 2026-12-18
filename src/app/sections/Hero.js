"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { business, services, stats } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import { Button, ButtonAnchor } from "@/app/components/ui";
import heroBackground from "#/hero-background.webp";

export const Hero = () => {
  const { openContact } = useContact();
  const sectionData = homePage.hero;

  // Years and projects from site.js, plus the number of services
  const proof = [
    ...stats.slice(0, 2).map((stat) => ({
      value: `${stat.value}${stat.suffix}`,
      label: stat.label,
    })),
    { value: services.length, label: "Services" },
  ];

  return (
    <Wrapper>
      <Frame>
        <Background
          src={heroBackground}
          alt=""
          priority
          fill
          sizes="100vw"
          placeholder="blur"
        />
        <Content>
          <Eyebrow data-aos="fade-up">{sectionData.eyebrow}</Eyebrow>
          <Heading data-aos="fade-up" data-aos-delay="80">
            {sectionData.heading} <em>{sectionData.headingAccent}</em>
          </Heading>
          <Description data-aos="fade-up" data-aos-delay="160">
            {sectionData.description}
          </Description>
          <Buttons data-aos="fade-up" data-aos-delay="240">
            <Button $variant="gold" onClick={() => openContact()}>
              Get a Free Quote{" "}
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Button>
            <ButtonAnchor $variant="ghostLight" href={`tel:${business.phone}`}>
              <i className="bi bi-telephone-fill" aria-hidden="true" /> Call Us
            </ButtonAnchor>
          </Buttons>
        </Content>

        <Proof data-aos="fade-up" data-aos-delay="320">
          {proof.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </Proof>
      </Frame>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 12px clamp(12px, 2vw, 24px) 0;
`;

const Frame = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: min(calc(100svh - 104px), 820px);
  padding: clamp(28px, 5vw, 72px);
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.ink};

  /* Dark wash from the bottom-left so text stays readable on the photo */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      linear-gradient(
        0deg,
        rgba(28, 22, 18, 0.88) 0%,
        rgba(28, 22, 18, 0.35) 55%,
        rgba(28, 22, 18, 0.1) 100%
      ),
      linear-gradient(90deg, rgba(28, 22, 18, 0.55), transparent 70%);
  }

  @media (max-width: 640px) {
    min-height: 600px;
    border-radius: ${({ theme }) => theme.radii.lg};
  }
`;

const Background = styled(Image)`
  z-index: -2;
  object-fit: cover;
  object-position: 40% 60%;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  max-width: 760px;
`;

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.goldBright};

  &::before {
    content: "";
    width: 32px;
    height: 1px;
    background: currentColor;
  }
`;

const Heading = styled.h1`
  font-size: clamp(48px, 8vw, 104px);
  line-height: 0.98;
  color: ${({ theme }) => theme.colors.onDark};

  em {
    font-style: italic;
    color: ${({ theme }) => theme.colors.goldBright};
  }
`;

const Description = styled.p`
  max-width: 54ch;
  font-size: clamp(16px, 1.5vw, 19px);
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.onDarkMuted};
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 420px) {
    width: 100%;
    flex-direction: column;
    & > * {
      width: 100%;
    }
  }
`;

const Proof = styled.div`
  position: absolute;
  right: clamp(28px, 5vw, 72px);
  bottom: clamp(28px, 5vw, 72px);
  display: grid;
  grid-template-columns: repeat(3, auto);
  padding: 20px 8px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: rgba(250, 247, 241, 0.1);
  border: 1px solid rgba(250, 247, 241, 0.2);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 clamp(16px, 2vw, 28px);
    border-left: 1px solid rgba(250, 247, 241, 0.2);
  }
  div:first-child {
    border-left: none;
  }

  strong {
    font-family: var(--font-display), serif;
    font-size: clamp(34px, 3.6vw, 48px);
    font-weight: 500;
    line-height: 1;
    color: ${({ theme }) => theme.colors.onDark};
  }
  span {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.goldBright};
  }

  @media (max-width: 1100px) {
    position: static;
    align-self: flex-start;
    margin-top: 36px;
  }
  @media (max-width: 420px) {
    align-self: stretch;
    grid-template-columns: repeat(3, 1fr);
    div {
      padding: 0 8px;
    }
    span {
      font-size: 10px;
    }
  }
`;
