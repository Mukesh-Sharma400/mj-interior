"use client";

import styled from "styled-components";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { business } from "@/app/data/site";
import { ContactForm } from "./ContactForm";

const FADE_MS = 250;

// Quote request dialog, opened through ContactProvider's `openContact()`
export const ContactPopup = ({ handleClose, defaultService = "" }) => {
  const titleId = useId();
  const firstFieldRef = useRef(null);
  const isClosingRef = useRef(false);
  const [visible, setVisible] = useState(false);

  // Fades the popup out, then unmounts it after `delay` ms
  const closePopup = useCallback(
    (delay = FADE_MS) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      setVisible(false);
      setTimeout(handleClose, delay);
    },
    [handleClose],
  );

  // Fade in, focus the first field and lock page scroll while open
  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    firstFieldRef.current?.focus({ preventScroll: true });
    document.body.classList.add("no-scroll");
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("no-scroll");
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePopup();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closePopup]);

  return (
    <Overlay
      $visible={visible}
      onMouseDown={(event) => {
        // Clicking the dimmed area (not the dialog) closes it
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        $visible={visible}
      >
        <DialogHeader>
          <div>
            <Title id={titleId}>Get a free quote</Title>
            <Subtitle>
              Tell us about your project and we&apos;ll get back to you shortly.
              Prefer to talk?{" "}
              <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
            </Subtitle>
          </div>
          <CloseBtn
            type="button"
            aria-label="Close"
            onClick={() => closePopup()}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </CloseBtn>
        </DialogHeader>
        <ContactForm
          defaultService={defaultService}
          firstFieldRef={firstFieldRef}
          // Stay open long enough for the "Message sent" toast to be read
          onSent={() => closePopup(1500)}
        />
      </Dialog>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: ${({ theme }) => theme.colors.overlay};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity ${FADE_MS}ms ease;

  @media (max-width: 560px) {
    align-items: flex-end;
    padding: 0;
  }
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 640px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  padding: clamp(24px, 4vw, 40px);
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border-top: 3px solid ${({ theme }) => theme.colors.gold};
  transform: translateY(${({ $visible }) => ($visible ? "0" : "16px")});
  transition: transform ${FADE_MS}ms ease;

  @media (max-width: 560px) {
    max-height: 92dvh;
    border-radius: ${({ theme }) => theme.radii.lg}
      ${({ theme }) => theme.radii.lg} 0 0;
    transform: translateY(${({ $visible }) => ($visible ? "0" : "100%")});
  }
`;

const DialogHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
`;

const Title = styled.h2`
  font-size: clamp(32px, 5vw, 40px);
`;

const Subtitle = styled.p`
  margin-top: 8px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};

  a {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.goldDeep};
    white-space: nowrap;
  }
`;

const CloseBtn = styled.button`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.ink};
  background: ${({ theme }) => theme.colors.paper};
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.paperDeep};
  }
`;
