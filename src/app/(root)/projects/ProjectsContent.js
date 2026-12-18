"use client";

import Image from "next/image";
import { useState } from "react";
import styled from "styled-components";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { Container, Section } from "@/app/components/ui";
import { CallToAction } from "@/app/sections/CallToAction";
import { projectsPage } from "@/app/data/pages";
import { projectCategories } from "@/app/data/projects";

const byAmountDesc = (a, b) => b.amountLakhs - a.amountLakhs;

const tabs = projectCategories.map((category) => ({
  ...category,
  projects: [...category.projects].sort(byAmountDesc),
}));

export function ProjectsContent() {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const activeTab = tabs.find((tab) => tab.id === activeTabId);

  return (
    <BaseLayout>
      <PageHeader
        title={projectsPage.heading}
        description={projectsPage.description}
      />

      <Section>
        <Container>
          <Toolbar>
            <Tabs role="tablist" aria-label="Project type">
              {tabs.map((tab) => (
                <Tab
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`${tab.id}-tab`}
                  aria-selected={tab.id === activeTabId}
                  aria-controls={`${tab.id}-panel`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                  <Count>{tab.projects.length}</Count>
                </Tab>
              ))}
            </Tabs>
          </Toolbar>

          <Grid
            role="tabpanel"
            id={`${activeTab.id}-panel`}
            aria-labelledby={`${activeTab.id}-tab`}
          >
            {activeTab.projects.map((project, index) => (
              <ProjectCard
                key={`${activeTab.id}-${project.client}-${project.location}`}
                project={project}
                photo={activeTab.photos[index % activeTab.photos.length]}
              />
            ))}
          </Grid>
        </Container>
      </Section>

      <CallToAction />
    </BaseLayout>
  );
}

function ProjectCard({ project, photo }) {
  return (
    <Card data-aos="fade-up">
      {/* Decorative: shows MJ Interior's work, not necessarily this project */}
      <Media>
        <Image
          src={photo.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <Amount>₹{project.amountLakhs} Lakhs</Amount>
      </Media>
      <Body>
        <h2>{project.client}</h2>
        <Location>
          <i className="bi bi-geo-alt" aria-hidden="true" />
          {project.location}
        </Location>
      </Body>
    </Card>
  );
}

const Toolbar = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: clamp(32px, 5vw, 56px);
`;

const Tabs = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 6px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.paperDeep};
`;

const Count = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 22px;
  padding: 0 8px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 12px;
  background: rgba(28, 22, 18, 0.08);
`;

const Tab = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 0 22px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.muted};
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.ink};
  }

  &[aria-selected="true"] {
    color: ${({ theme }) => theme.colors.onDark};
    background: ${({ theme }) => theme.colors.ink};

    ${Count} {
      color: ${({ theme }) => theme.colors.ink};
      background: ${({ theme }) => theme.colors.gold};
    }
  }

  @media (max-width: 420px) {
    padding: 0 14px;
    font-size: 14px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Media = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.md};

  img {
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  padding: 10px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};

    ${Media} img {
      transform: scale(1.05);
    }
  }
`;

const Amount = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  background: ${({ theme }) => theme.colors.gold};
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 12px 12px;

  h2 {
    font-size: 28px;
  }
`;

const Location = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};

  i {
    color: ${({ theme }) => theme.colors.goldDeep};
  }
`;
