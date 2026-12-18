"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { business } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import { Counting } from "./Counting";
import {
  Button,
  ButtonLink,
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionTitle,
} from "@/app/components/ui";

export const AboutUs = () => {
  const { openContact } = useContact();
  const sectionData = homePage.about;

  return (
    <Section id="about">
      <Container>
        <Grid>
          <Visual data-aos="fade-right">
            <Photo>
              <Image
                src={sectionData.photo.image}
                alt={sectionData.photo.alt}
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
              />
            </Photo>
            <Founder>
              <FounderPhoto>
                <Image
                  src={sectionData.founderPhoto.image}
                  alt={sectionData.founderPhoto.alt}
                  fill
                  sizes="72px"
                />
              </FounderPhoto>
              <div>
                <strong>{business.founder}</strong>
                <span>
                  {sectionData.founderRole} · Est. {business.foundedYear}
                </span>
              </div>
            </Founder>
          </Visual>

          <Content>
            <Eyebrow data-aos="fade-up">{sectionData.smallHeading}</Eyebrow>
            <SectionTitle data-aos="fade-up">
              {sectionData.heading}
            </SectionTitle>
            <Lead data-aos="fade-up">{sectionData.description}</Lead>
            <Highlights data-aos="fade-up">
              {sectionData.highlights.map((item) => (
                <li key={item}>
                  <i className="bi bi-check2" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </Highlights>
            <div data-aos="fade-up">
              <Counting />
            </div>
            <Buttons data-aos="fade-up">
              <Button onClick={() => openContact()}>Contact Now</Button>
              <ButtonLink href="/about-us" $variant="ghost">
                Our story <i className="bi bi-arrow-right" aria-hidden="true" />
              </ButtonLink>
            </Buttons>
          </Content>
        </Grid>
      </Container>
    </Section>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: center;
  gap: clamp(48px, 7vw, 96px);

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Visual = styled.div`
  position: relative;
  padding-bottom: 40px;
`;

const Photo = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 200px 200px ${({ theme }) => theme.radii.xl}
    ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};

  img {
    object-fit: cover;
  }

  @media (max-width: 960px) {
    aspect-ratio: 1;
    max-width: 560px;
    margin: 0 auto;
  }
`;

const Founder = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  width: max-content;
  max-width: calc(100% - 32px);
  padding: 12px 22px 12px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  div {
    display: flex;
    flex-direction: column;
    line-height: 1.3;
  }
  strong {
    font-family: var(--font-display), serif;
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const FounderPhoto = styled.span`
  position: relative;
  flex: none;
  width: 56px;
  height: 56px;
  overflow: hidden;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.gold};

  img {
    object-fit: cover;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const Highlights = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  i {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 50%;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.gold};
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;
