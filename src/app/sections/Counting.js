"use client";

import CountUp from "react-countup";
import styled from "styled-components";
import { useInView } from "react-intersection-observer";
import { stats } from "@/app/data/site";

// Animated counters (years, projects, reviews), counted up once when they
// scroll into view.
export const Counting = () => {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });

  return (
    <Grid ref={ref}>
      {stats.map(({ value, suffix, label }) => (
        <Stat key={label}>
          <Value>
            {inView ? <CountUp start={0} end={value} duration={2.5} /> : 0}
            {suffix}
          </Value>
          <Label>{label}</Label>
        </Stat>
      ))}
    </Grid>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(${stats.length}, 1fr);
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 20px 0;

  & + & {
    padding-left: clamp(16px, 3vw, 32px);
    border-left: 1px solid ${({ theme }) => theme.colors.line};
  }
`;

const Value = styled.p`
  font-family: var(--font-display), serif;
  font-size: clamp(40px, 5vw, 60px);
  line-height: 1;
  color: ${({ theme }) => theme.colors.ink};
  font-variant-numeric: tabular-nums;
`;

const Label = styled.p`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.goldDeep};
`;
