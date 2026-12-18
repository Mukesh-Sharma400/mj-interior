"use client";

import Link from "next/link";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { services } from "@/app/data/site";
import {
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
  Tag,
} from "@/app/components/ui";

const serviceByName = Object.fromEntries(
  services.map((service) => [service.name, service]),
);

// The four stages of a project, with the services used in each
export const Process = () => {
  const sectionData = homePage.process;

  return (
    <Section $tone="deep">
      <Container>
        <SectionHeader $center data-aos="fade-up">
          <Eyebrow>{sectionData.smallHeading}</Eyebrow>
          <SectionTitle>{sectionData.heading}</SectionTitle>
          <Lead>{sectionData.description}</Lead>
        </SectionHeader>

        <Steps>
          {sectionData.steps.map((step, index) => (
            <Step
              key={step.title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Marker aria-hidden="true">
                <span>{index + 1}</span>
              </Marker>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <Tags aria-label="Services involved">
                {step.services
                  .map((name) => serviceByName[name])
                  .filter(Boolean)
                  .map((service) => (
                    <li key={service.slug}>
                      <Tag as={Link} href={`/services#${service.slug}`}>
                        <i
                          className={`bi ${service.icon}`}
                          aria-hidden="true"
                        />
                        {service.name}
                      </Tag>
                    </li>
                  ))}
              </Tags>
            </Step>
          ))}
        </Steps>
      </Container>
    </Section>
  );
};

const Steps = styled.ol`
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;

  /* Line joining the step markers */
  &::before {
    content: "";
    position: absolute;
    top: 28px;
    left: 28px;
    right: 28px;
    height: 1px;
    background: ${({ theme }) => theme.colors.gold};
    opacity: 0.5;
  }

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
    &::before {
      display: none;
    }
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Step = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3 {
    margin-top: 12px;
    font-size: 30px;
  }

  p {
    font-size: 15px;
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Marker = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.paperDeep};

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    font-family: var(--font-display), serif;
    font-size: 22px;
    font-style: italic;
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.gold};
  }
`;

const Tags = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;

  a {
    font-size: 12px;
    transition: border-color 0.2s ease;
  }
  a:hover {
    border-color: ${({ theme }) => theme.colors.gold};
  }
  i {
    color: ${({ theme }) => theme.colors.goldDeep};
  }
`;
