"use client";

import Image from "next/image";
import styled, { css } from "styled-components";
import { aboutUsPage } from "@/app/data/pages";
import { business } from "@/app/data/site";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import {
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionTitle,
} from "@/app/components/ui";
import { Counting } from "@/app/sections/Counting";
import { Process } from "@/app/sections/Process";
import { CallToAction } from "@/app/sections/CallToAction";

export function AboutUsContent() {
  const { founder, story, mission } = aboutUsPage;

  return (
    <BaseLayout>
      <PageHeader title={aboutUsPage.heading} />

      <Section>
        <Container>
          <FounderCard data-aos="fade-up">
            <FounderPhoto>
              <Image
                src={founder.photo.image}
                alt={founder.photo.alt}
                fill
                sizes="(max-width: 800px) 240px, 320px"
              />
            </FounderPhoto>
            <div>
              <Eyebrow>Founder · Est. {business.foundedYear}</Eyebrow>
              <FounderName>{founder.heading}</FounderName>
              <Lead>{founder.description}</Lead>
            </div>
          </FounderCard>

          <Stats data-aos="fade-up">
            <Counting />
          </Stats>

          {[story, mission].map((block, index) => (
            <Story key={block.heading} $reverse={index % 2 === 1}>
              <StoryImage data-aos={index % 2 ? "fade-left" : "fade-right"}>
                <Image
                  src={block.photo.image}
                  alt={block.photo.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </StoryImage>
              <StoryText data-aos="fade-up">
                <Eyebrow>{block.smallHeading}</Eyebrow>
                <SectionTitle>{block.heading}</SectionTitle>
                <Lead>{block.description}</Lead>
              </StoryText>
            </Story>
          ))}
        </Container>
      </Section>

      <Process />
      <CallToAction />
    </BaseLayout>
  );
}

const FounderCard = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  align-items: center;
  gap: clamp(32px, 5vw, 64px);
  padding: clamp(24px, 4vw, 48px);
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};

  & > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;

    & > div:last-child {
      align-items: center;
    }
  }
`;

const FounderPhoto = styled.div`
  position: relative;
  width: 100%;
  max-width: 320px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 160px 160px ${({ theme }) => theme.radii.lg}
    ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};

  img {
    object-fit: cover;
  }

  @media (max-width: 800px) {
    max-width: 240px;
  }
`;

const FounderName = styled.h2`
  font-size: clamp(40px, 5vw, 60px);
`;

const Stats = styled.div`
  margin: clamp(40px, 6vw, 72px) 0 clamp(64px, 9vw, 120px);
`;

const Story = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(32px, 6vw, 88px);

  & + & {
    margin-top: clamp(64px, 9vw, 120px);
  }

  ${({ $reverse }) =>
    $reverse &&
    css`
      & > :first-child {
        order: 2;
      }
    `}

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    & > :first-child {
      order: 0;
    }
  }
`;

const StoryImage = styled.div`
  position: relative;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.xl};
  box-shadow: ${({ theme }) => theme.shadows.md};

  img {
    object-fit: cover;
  }
`;

const StoryText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;
