"use client";

import Image from "next/image";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { linedBackground } from "@/app/colors";
import { aboutUsPage } from "@/app/data/pages";
import { BaseLayout } from "@/app/components/BaseLayout";

export function AboutUsContent() {
  // Start at 0 on both server and client to avoid a hydration mismatch;
  // the real width is read after mount.
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const { founder, story, mission } = aboutUsPage;

  return (
    <BaseLayout>
      <Header data-aos="fade-up">
        <Heading>{aboutUsPage.heading}</Heading>
      </Header>
      <ContentWrapper>
        <BigSectionWrapper>
          <FounderImage
            src={founder.photo.image}
            alt={founder.photo.alt}
            sizes="250px"
            data-aos={screenWidth > 768 ? "fade-left" : "fade-up"}
          />
          <div>
            <SectionHeading as="h2">{founder.heading}</SectionHeading>
            <SectionDescription>{founder.description}</SectionDescription>
          </div>
        </BigSectionWrapper>
        <SectionWrapper className="section-first">
          <RightSide data-aos={screenWidth > 768 ? "fade-left" : "fade-right"}>
            <SmallHeading>{story.smallHeading}</SmallHeading>
            <SectionHeading as="h2">{story.heading}</SectionHeading>
            <SectionDescription>{story.description}</SectionDescription>
          </RightSide>
          <LeftSide>
            <SectionImage
              src={story.photo.image}
              alt={story.photo.alt}
              sizes="(max-width: 768px) 100vw, 650px"
            />
          </LeftSide>
        </SectionWrapper>
        <SectionWrapper className="section-second">
          <LeftSide>
            <SectionImage
              src={mission.photo.image}
              alt={mission.photo.alt}
              sizes="(max-width: 768px) 100vw, 650px"
            />
          </LeftSide>
          <RightSide data-aos="fade-right">
            <SmallHeading>{mission.smallHeading}</SmallHeading>
            <SectionHeading as="h2">{mission.heading}</SectionHeading>
            <SectionDescription>{mission.description}</SectionDescription>
          </RightSide>
        </SectionWrapper>
      </ContentWrapper>
    </BaseLayout>
  );
}

const Header = styled.div`
  max-width: 900px;
  margin: 100px auto 0;
  text-align: center;
  padding: 50px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 1024px) {
    max-width: 750px;
  }
  @media (max-width: 850px) {
    max-width: 90%;
  }
  @media (max-width: 768px) {
    max-width: 85%;
  }
`;

const Heading = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.5s ease-in-out;

  @media (max-width: 1024px) {
    font-size: 30px;
  }
  @media (max-width: 376px) {
    font-size: 25px;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  transition: all 0.5s ease-in-out;
`;

const FounderImage = styled(Image)`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  transition: all 0.5s ease-in-out;

  @media (max-width: 1024px) {
    width: 230px;
    height: 230px;
  }
`;

const LeftSide = styled.div`
  width: 100%;
  height: 100%;
  padding: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.5s ease-in-out;

  @media (max-width: 550px) {
    padding: 40px 30px;
  }
  @media (max-width: 426px) {
    padding: 30px 20px;
  }
`;

const SectionImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.5s ease-in-out;
`;

const RightSide = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 50px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    gap: 40px;
    height: fit-content;
  }
  @media (max-width: 550px) {
    padding: 40px 30px;
  }
  @media (max-width: 426px) {
    padding: 30px 20px;
  }
  @media (max-width: 376px) {
    gap: 30px;
  }
  @media (max-width: 321px) {
    gap: 25px;
  }
`;

const SmallHeading = styled.p`
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
  text-transform: uppercase;
  letter-spacing: 2px;
  transition: all 0.5s ease-in-out;
`;

const SectionHeading = styled.h1`
  font-size: 50px;
  transition: all 0.5s ease-in-out;

  @media (max-width: 1024px) {
    font-size: 30px;
  }
  @media (max-width: 376px) {
    font-size: 25px;
  }
`;

const SectionDescription = styled.p`
  font-size: 20px;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.muted};
  transition: all 0.5s ease-in-out;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
  @media (max-width: 376px) {
    font-size: 14px;
  }
`;

const BigSectionWrapper = styled.div`
  padding: 0 5%;
  display: flex;
  align-items: center;
  gap: 100px;
  margin: 0 50px 50px;
  transition: all 0.5s ease-in-out;

  ${SectionHeading} {
    margin-bottom: 0.5rem !important;
  }

  @media (max-width: 1024px) {
    gap: 50px;
  }
  @media (max-width: 768px) {
    padding: 0 0 30px 0;
    gap: 20px;
    flex-direction: column;

    ${SectionHeading} {
      margin-bottom: 1rem !important;
    }
  }
  @media (max-width: 550px) {
    margin: 0 30px;
  }
  @media (max-width: 426px) {
    margin: 0 20px;
  }
`;

const SectionWrapper = styled.div`
  width: 100%;
  padding: 0 5%;
  height: 500px;
  max-height: 500px;
  display: flex;
  align-items: center;
  transition: all 0.5s ease-in-out;

  &.section-first {
    ${({ theme }) => linedBackground(theme.colors.brownLine, theme.colors.brown)}

    ${SmallHeading} {
      color: ${({ theme }) => theme.colors.white};
    }
    ${SectionHeading} {
      color: ${({ theme }) => theme.colors.white};
    }
  }

  @media (max-width: 768px) {
    padding: 0;
    &.section-second {
      flex-direction: column-reverse;
    }
    flex-direction: column;
    height: 100%;
    max-height: unset;
  }
`;
