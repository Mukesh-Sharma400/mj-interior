"use client";

import Image from "next/image";
import styled from "styled-components";
import { contactUsPage } from "@/app/data/pages";
import { contactLinks, socialLinks } from "@/app/data/site";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { ContactForm } from "@/app/components/ContactForm";
import {
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionTitle,
} from "@/app/components/ui";

const contactLabels = ["Call us", "Email us", "Visit us"];

export function ContactUsContent() {
  const { visit, office } = contactUsPage;

  return (
    <BaseLayout>
      <PageHeader
        title={contactUsPage.heading}
        description={contactUsPage.description}
      />

      <Section>
        <Container>
          <Grid>
            <FormCard data-aos="fade-up">
              <h2>Get a free quote</h2>
              <p>Share a few details and we&apos;ll get back to you shortly.</p>
              <ContactForm />
            </FormCard>

            <Info>
              <Eyebrow data-aos="fade-up">{visit.smallHeading}</Eyebrow>
              <SectionTitle data-aos="fade-up">{visit.heading}</SectionTitle>
              <Lead data-aos="fade-up">{office.description}</Lead>

              <ContactList data-aos="fade-up">
                {contactLinks.map((link, index) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                    >
                      <i className={link.icon} aria-hidden="true" />
                      <span>
                        <small>{contactLabels[index]}</small>
                        {link.text}
                      </span>
                    </a>
                  </li>
                ))}
              </ContactList>

              <Socials data-aos="fade-up">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={link.className} aria-hidden="true" />
                    {link.label}
                  </a>
                ))}
              </Socials>
            </Info>
          </Grid>

          <Office data-aos="fade-up">
            <Image
              src={office.photo.image}
              alt={office.photo.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
            <OfficeLabel>
              <i className="bi bi-building" aria-hidden="true" />
              {office.heading}
            </OfficeLabel>
          </Office>
        </Container>
      </Section>
    </BaseLayout>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: start;
  gap: clamp(40px, 6vw, 80px);

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled.div`
  padding: clamp(24px, 4vw, 44px);
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-top: 3px solid ${({ theme }) => theme.colors.gold};
  box-shadow: ${({ theme }) => theme.shadows.md};

  h2 {
    font-size: clamp(34px, 4vw, 44px);
  }
  & > p {
    margin: 8px 0 24px;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ContactList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;

  a {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 18px;
    border-radius: ${({ theme }) => theme.radii.lg};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.line};
    transition: border-color 0.2s ease;
  }
  a:hover {
    border-color: ${({ theme }) => theme.colors.gold};
  }

  i {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    font-size: 18px;
    color: ${({ theme }) => theme.colors.goldDeep};
    background: ${({ theme }) => theme.colors.goldSoft};
  }

  span {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-weight: 600;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.ink};
    overflow-wrap: anywhere;
  }

  small {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    border: 1px solid ${({ theme }) => theme.colors.line};
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;
  }
  a:hover {
    background: ${({ theme }) => theme.colors.goldSoft};
    border-color: ${({ theme }) => theme.colors.gold};
  }
  i {
    color: ${({ theme }) => theme.colors.goldDeep};
  }
`;

const Office = styled.figure`
  position: relative;
  margin-top: clamp(56px, 8vw, 96px);
  aspect-ratio: 21 / 9;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.xl};

  img {
    object-fit: cover;
  }

  @media (max-width: 640px) {
    aspect-ratio: 4 / 3;
    border-radius: ${({ theme }) => theme.radii.lg};
  }
`;

const OfficeLabel = styled.figcaption`
  position: absolute;
  left: 20px;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  background: rgba(250, 247, 241, 0.94);

  i {
    color: ${({ theme }) => theme.colors.goldDeep};
  }
`;
