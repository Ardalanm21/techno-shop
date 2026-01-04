import { useEffect, useRef } from "react";

export function useCloseOnModal(isOpen, onClose) {
  const contentRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleMouseDown(e) {
      if (contentRef.current && !contentRef.current.contains(e.target)) {
        onClose();
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return contentRef;
}