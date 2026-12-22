import React from "react";
import {useOnceReveal} from "../../hooks/useOnceReveal";

interface SectionHeadingProps {
  number: string;
  category: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
  direction?: "up" | "left" | "right";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  category,
  title,
  dark = false,
  align = "left",
}) => {
  const isCenter = align === "center";
  const {ref, revealed} = useOnceReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-revealed={revealed ? "true" : "false"}
      className={`reveal-item ${isCenter ? "mx-auto text-center max-w-3xl" : "max-w-3xl"}`}
    >
      <div
        className={`type-label flex items-center gap-3 ${
          isCenter ? "justify-center" : ""
        } ${dark ? "text-[#E2C285]" : "text-[#856125]"}`}
      >
        <span className="tabular-nums font-bold">{number}</span>
        <span
          data-reveal-line
          className={`inline-block h-[1.5px] w-10 transition-transform duration-500 ease-out origin-left ${
            revealed ? "scale-x-100" : "scale-x-50"
          } ${dark ? "bg-[#E2C285]" : "bg-[#B58A45]"}`}
          aria-hidden="true"
        />
        <span>{category}</span>
      </div>

      <div className="mt-3 overflow-visible py-1">
        <h2
          data-reveal-heading
          className={`type-section-heading ${
            dark ? "text-[#FCF9F2]" : "text-[#0B1F35]"
          }`}
        >
          {title}
        </h2>
      </div>
    </div>
  );
};
