import React from "react";

export default function SectionWave({
  flip = false,
  color = "#F7F5F1",
  className = "",
}: {
  flip?: boolean;
  color?: string;
  className?: string;
}) {
  // “Smile” wave separator inspired by the reference site.
  // `color` should match the background color of the NEXT section.
  return (
    <svg
      className={["lux-wave", flip ? "rotate-180" : "", className].join(" ")}
      viewBox="0 0 1440 80"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,8 C240,72 480,72 720,48 C960,24 1200,-4 1440,24 L1440,80 L0,80 Z"
        fill={color}
      />
    </svg>
  );
}
