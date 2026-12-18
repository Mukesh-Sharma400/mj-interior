"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import styled, { css } from "styled-components";
import { homePage } from "@/app/data/pages";
import { services } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import {
  Button,
  ButtonLink,
  Container,
  Eyebrow,
  IconChip,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
} from "@/app/components/ui";

const number = (index) => String(index + 1).padStart(2, "0");

// Numbered index of every service. On wide screens, hovering or focusing a
// row shows its photo and description in the panel beside the list; on
// narrow screens each row shows its own thumbnail and description.
export const Services = () => {
  const { openContact } = useContact();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionData = homePage.services;
  const active = services[activeIndex];

  return (
    <Section $tone="dark" id="services">
      <Container>
        <SectionHeader $split data-aos="fade-up">
          <Eyebrow $onDark>{sectionData.smallHeading}</Eyebrow>
          <SectionTitle $onDark>{sectionData.heading}</SectionTitle>
          <Lead $onDark>{sectionData.description}</Lead>
        </SectionHeader>

        <Layout>
          <List>
            {services.map((service, index) => (
              <li key={service.slug}>
                <Row
                  href={`/services#${service.slug}`}
                  $active={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                >
                  <Number>{number(index)}</Number>
                  <Thumb>
                    <Image src={service.image} alt="" fill sizes="80px" />
                  </Thumb>
                  <RowText>
                    <Name>{service.name}</Name>
                    <RowDescription>{service.description}</RowDescription>
                  </RowText>
                  <Arrow className="bi bi-arrow-up-right" aria-hidden="true" />
                </Row>
              </li>
            ))}
          </List>

          <Preview aria-hidden="true">
            <PreviewImages>
              {services.map((service, index) => (
                <PreviewImage
                  key={service.slug}
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 1100px) 0px, 520px"
                  $visible={index === activeIndex}
                />
              ))}
              <PreviewNumber>
                {number(activeIndex)} / {number(services.length - 1)}
              </PreviewNumber>
            </PreviewImages>
            <PreviewBody>
              <IconChip $onDark $size={44}>
                <i className={`bi ${active.icon}`} />
              </IconChip>
              <h3>{active.name}</h3>
              <p>{active.description}</p>
              <Button
                $variant="gold"
                $size="sm"
                tabIndex={-1}
                onClick={() => openContact(active.name)}
              >
                Get a quote <i className="bi bi-arrow-right" />
              </Button>
            </PreviewBody>
          </Preview>
        </Layout>

        <Footer data-aos="fade-up">
          <ButtonLink href="/services" $variant="ghostLight">
            Explore all services{" "}
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </ButtonLink>
        </Footer>
      </Container>
    </Section>
  );
};

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

const List = styled.ol`
  list-style: none;
  border-top: 1px solid ${({ theme }) => theme.colors.lineDark};
`;

const Number = styled.span`
  font-family: var(--font-display), serif;
  font-size: 20px;
  font-style: italic;
  color: ${({ theme }) => theme.colors.onDarkMuted};
  transition: color 0.25s ease;
`;

const Thumb = styled.span`
  display: none;
  position: relative;
  width: 72px;
  height: 72px;
  flex: none;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.sm};

  img {
    object-fit: cover;
  }

  @media (max-width: 1100px) {
    display: block;
  }
`;

const RowText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

const Name = styled.span`
  font-family: var(--font-display), serif;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 500;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.onDark};
  transition:
    color 0.25s ease,
    transform 0.25s ease;
`;

const RowDescription = styled.span`
  display: none;
  font-size: 14px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.onDarkMuted};

  @media (max-width: 1100px) {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const Arrow = styled.i`
  justify-self: end;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.onDarkMuted};
  transition:
    color 0.25s ease,
    transform 0.25s ease;
`;

const Row = styled(Link)`
  display: grid;
  grid-template-columns: 48px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 20px 4px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.lineDark};

  &:hover ${Name}, &:focus-visible ${Name} {
    color: ${({ theme }) => theme.colors.goldBright};
  }

  ${({ $active, theme }) =>
    $active &&
    css`
      @media (min-width: 1101px) {
        ${Name} {
          color: ${theme.colors.goldBright};
          transform: translateX(8px);
        }
        ${Number}, ${Arrow} {
          color: ${theme.colors.goldBright};
        }
        ${Arrow} {
          transform: rotate(45deg);
        }
      }
    `}

  @media (max-width: 1100px) {
    grid-template-columns: 28px auto 1fr auto;
    gap: 14px;
    padding: 16px 0;

    ${Number} {
      font-size: 16px;
    }
  }
`;

const Preview = styled.div`
  position: sticky;
  top: 112px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.inkSoft};
  border: 1px solid ${({ theme }) => theme.colors.lineDark};

  @media (max-width: 1100px) {
    display: none;
  }
`;

const PreviewImages = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
`;

const PreviewImage = styled(Image)`
  object-fit: cover;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: scale(${({ $visible }) => ($visible ? 1 : 1.04)});
  transition:
    opacity 0.45s ease,
    transform 0.6s ease;
`;

const PreviewNumber = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.ink};
  background: rgba(250, 247, 241, 0.92);
`;

const PreviewBody = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 28px;

  h3 {
    font-size: 34px;
    color: ${({ theme }) => theme.colors.onDark};
  }
  p {
    font-size: 15px;
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.onDarkMuted};
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 48px;
`;
