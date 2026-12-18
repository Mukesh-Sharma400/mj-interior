"use client";

import Image from "next/image";
import styled from "styled-components";
import { galleryPage } from "@/app/data/pages";
import { gallery } from "@/app/data/gallery";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { Container, Section } from "@/app/components/ui";
import { CallToAction } from "@/app/sections/CallToAction";

export function GalleryContent() {
  return (
    <BaseLayout>
      <PageHeader
        title={galleryPage.heading}
        description={galleryPage.description}
      />

      <Section>
        <Container>
          {/* CSS columns give a masonry layout without JavaScript */}
          <Columns>
            {gallery.map((photo) => (
              <Tile key={photo.alt} data-aos="fade-up">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder="blur"
                />
                <figcaption>{photo.alt}</figcaption>
              </Tile>
            ))}
          </Columns>
        </Container>
      </Section>

      <CallToAction />
    </BaseLayout>
  );
}

const Columns = styled.div`
  columns: 3 300px;
  column-gap: 16px;
`;

const Tile = styled.figure`
  position: relative;
  break-inside: avoid;
  margin-bottom: 16px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.paperDeep};

  img {
    width: 100%;
    height: auto;
    transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  figcaption {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 12px;
    padding: 8px 12px;
    border-radius: ${({ theme }) => theme.radii.sm};
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    background: rgba(250, 247, 241, 0.94);
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
  &:hover figcaption {
    opacity: 1;
    transform: translateY(0);
  }

  @media (hover: none) {
    figcaption {
      display: none;
    }
  }
`;
