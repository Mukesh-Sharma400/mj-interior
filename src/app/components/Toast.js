import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";

// Shows `message` for `duration` ms. Returns [toast, showToast].
export function useToast(duration = 3000) {
  const timeoutRef = useRef(null);
  const [toast, setToast] = useState({ visible: false, message: "" });

  const showToast = useCallback(
    (message) => {
      setToast({ visible: true, message });
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setToast({ visible: false, message: "" });
      }, duration);
    },
    [duration],
  );

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return [toast, showToast];
}

// Rendered into <body> so a transformed parent (like the contact popup)
// can't change where the fixed-position toast appears.
export const Toast = ({ toast }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <ToastWrapper $visible={toast.visible} role="status" aria-live="polite">
      {toast.message && (
        <DisplayWrapper>
          <i className="bi bi-info-circle-fill" aria-hidden="true" />
          {toast.message}
        </DisplayWrapper>
      )}
    </ToastWrapper>,
    document.body,
  );
};

const ToastWrapper = styled.div`
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 110;
  transform: translate(-50%, ${({ $visible }) => ($visible ? "0" : "24px")});
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
`;

const DisplayWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  max-width: calc(100vw - 32px);
  padding: 14px 20px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.onDark};
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  i {
    color: ${({ theme }) => theme.colors.goldBright};
  }
`;
