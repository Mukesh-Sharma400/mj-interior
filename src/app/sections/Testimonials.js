"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { testimonials } from "@/app/data/testimonials";
import {
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
} from "@/app/components/ui";

const Stars = ({ rating }) => (
  <StarsWrapper role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <i
        key={i}
        className={i <= rating ? "bi bi-star-fill" : "bi bi-star"}
        aria-hidden="true"
      />
    ))}
  </StarsWrapper>
);

export const Testimonials = () => {
  const sectionData = homePage.testimonials;

  return (
    <Section id="testimonials">
      <Container>
        <SectionHeader $center data-aos="fade-up">
          <Eyebrow>{sectionData.smallHeading}</Eyebrow>
          <SectionTitle>{sectionData.heading}</SectionTitle>
          <Lead>{sectionData.description}</Lead>
        </SectionHeader>

        {/* CSS columns give a masonry layout without JavaScript */}
        <Columns>
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} data-aos="fade-up">
              <Quote aria-hidden="true">&ldquo;</Quote>
              <Stars rating={testimonial.rating} />
              <Message>{testimonial.message}</Message>
              <Person>
                <Avatar>
                  <Image src={testimonial.image} alt="" fill sizes="48px" />
                </Avatar>
                <span>{testimonial.name}</span>
              </Person>
            </Card>
          ))}
        </Columns>
      </Container>
    </Section>
  );
};

const Columns = styled.div`
  columns: 3 320px;
  column-gap: 20px;
`;

const Card = styled.figure`
  position: relative;
  break-inside: avoid;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
  padding: 28px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  transition:
    box-shadow 0.3s ease,
    border-color 0.3s ease;

  &:hover {
    border-color: transparent;
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

const Quote = styled.span`
  position: absolute;
  top: 8px;
  right: 24px;
  font-family: var(--font-display), serif;
  font-size: 88px;
  line-height: 1;
  color: ${({ theme }) => theme.colors.goldSoft};
`;

const StarsWrapper = styled.span`
  display: flex;
  gap: 3px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.star};
`;

const Message = styled.blockquote`
  position: relative;
  font-size: 15px;
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.text};
`;

const Person = styled.figcaption`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  span {
    font-family: var(--font-display), serif;
    font-size: 20px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
`;

const Avatar = styled.span`
  position: relative;
  flex: none;
  width: 44px;
  height: 44px;
  overflow: hidden;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.paperDeep};

  img {
    object-fit: cover;
  }
`;
