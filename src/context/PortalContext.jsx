import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PortalContext = createContext(null);

/**
 * Coordinates the signature Portal Zoom transition:
 * 1. Captures clicked portal element rect + image + title + destination.
 * 2. Expands a full-viewport cinematic layer from that exact geometry.
 * 3. Navigates to destination route seamlessly once expanded.
 * 4. Fades out reveal layer so the destination feels entered *through* the photo.
 */
export function PortalProvider({ children }) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [transition, setTransition] = useState(null);
  const busyRef = useRef(false);

  const triggerPortal = useCallback(
    (payload, sourceRect) => {
      if (busyRef.current) return;

      // Reduced motion fallback: clean immediate navigation
      if (reducedMotion || !sourceRect) {
        navigate(payload.to, { state: { fromPortal: payload.id, title: payload.title } });
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      busyRef.current = true;
      setTransition({
        ...payload,
        rect: {
          top: sourceRect.top,
          left: sourceRect.left,
          width: sourceRect.width,
          height: sourceRect.height,
        },
        phase: 'entering',
      });

      // After expansion finishes, switch route cleanly beneath the full-bleed portal
      window.setTimeout(() => {
        navigate(payload.to, { state: { fromPortal: payload.id, title: payload.title } });
        window.scrollTo({ top: 0, behavior: 'auto' });
        setTransition((prev) => (prev ? { ...prev, phase: 'revealing' } : null));
      }, 760);

      // Clear overlay cleanly
      window.setTimeout(() => {
        setTransition(null);
        busyRef.current = false;
      }, 1360);
    },
    [navigate, reducedMotion]
  );

  return (
    <PortalContext.Provider value={{ triggerPortal, transition }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
