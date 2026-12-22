import React from "react";
import {useOnceReveal} from "../../hooks/useOnceReveal";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  as?: "h2" | "h3" | "p" | "div";
  delayProgress?: number;
}

/**
 * Permanent-visibility heading reveal using a single IntersectionObserver.
 * Never splits Devanagari characters/matras and never fades back out on fast/reverse scroll.
 */
export const RevealHeading: React.FC<RevealProps> = ({
  children,
  className = "",
  as = "h2",
}) => {
  const {ref, revealed} = useOnceReveal<HTMLElement>();
  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      data-reveal-heading
      data-revealed={revealed ? "true" : "false"}
      className={`reveal-item ${className}`}
    >
      {children}
    </Tag>
  );
};

/**
 * Permanent-visibility paragraph reveal — stays opacity: 1 once revealed.
 */
export const RevealParagraph: React.FC<RevealProps> = ({
  children,
  className = "",
}) => {
  const {ref, revealed} = useOnceReveal<HTMLParagraphElement>();
  return (
    <p
      ref={ref}
      data-reveal-paragraph
      data-revealed={revealed ? "true" : "false"}
      className={`reveal-item ${className}`}
    >
      {children}
    </p>
  );
};
