"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import {
  business,
  contactLinks,
  developer,
  routes,
  services,
  socialLinks,
} from "@/app/data/site";
import { footer } from "@/app/data/pages";
import { Container } from "./ui";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Wrapper>
      <Container>
        <Top>
          <BrandColumn>
            {/* The logo has dark lettering, so it sits on an ivory card */}
            <Brand href="/" aria-label={`${business.name} home`}>
              <Image src={business.logo} alt={business.name} sizes="200px" />
            </Brand>
            <Description>{business.footerDescription}</Description>
            <Socials>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <i className={link.className} aria-hidden="true" />
                </a>
              ))}
            </Socials>
          </BrandColumn>

          <Column>
            <Heading>{footer.servicesHeading}</Heading>
            <ServiceList>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ServiceList>
          </Column>

          <Column>
            <Heading>{footer.pagesHeading}</Heading>
            <List>
              {routes.map((route) => (
                <li key={route.path}>
                  <Link href={route.path}>{route.label}</Link>
                </li>
              ))}
            </List>
          </Column>

          <Column>
            <Heading>{footer.contactHeading}</Heading>
            <ContactList>
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <i className={link.icon} aria-hidden="true" />
                    <span>{link.text}</span>
                  </a>
                </li>
              ))}
            </ContactList>
          </Column>
        </Top>

        <Bottom>
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          <p>
            Designed and developed by{" "}
            <a href={developer.url} target="_blank" rel="noopener">
              {developer.name}
            </a>
          </p>
        </Bottom>
      </Container>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
  padding-top: clamp(56px, 8vw, 96px);
  color: ${({ theme }) => theme.colors.onDarkMuted};
  background: ${({ theme }) => theme.colors.ink};
  font-size: 15px;

  a {
    transition: color 0.2s ease;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.goldBright};
  }
`;

const Top = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1.2fr 0.6fr 1.4fr;
  gap: 48px;
  padding-bottom: 56px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
`;

const Brand = styled(Link)`
  display: inline-flex;
  padding: 12px 18px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.paper};

  img {
    width: auto;
    height: 52px;
  }
`;

const Description = styled.p`
  max-width: 42ch;
  line-height: 1.75;
`;

const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    font-size: 17px;
    color: ${({ theme }) => theme.colors.onDark};
    border: 1px solid ${({ theme }) => theme.colors.lineDark};
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.gold};
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Heading = styled.h3`
  font-family: var(--font-sans), sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.goldBright};
`;

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ServiceList = styled(List)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 20px;

  @media (max-width: 380px) {
    grid-template-columns: 1fr;
  }
`;

const ContactList = styled(List)`
  gap: 16px;

  a {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.onDark};
    overflow-wrap: anywhere;
  }

  i {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    color: ${({ theme }) => theme.colors.goldBright};
    background: rgba(201, 168, 76, 0.12);
  }

  span {
    padding-top: 6px;
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 24px 0 32px;
  border-top: 1px solid ${({ theme }) => theme.colors.lineDark};
  font-size: 14px;

  a {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.onDark};
  }
`;
