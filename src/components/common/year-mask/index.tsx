
"use client";

const YearMask = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="absolute h-0 w-0"
      aria-hidden="true"
    >
      <defs>
        <mask
          id="year-mask"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="709"
          height="355"
        >
          <rect width="709" height="355" fill="black" />
          <g fill="white">
            <path d="..." />
            <path d="..." />
            <path d="..." />
            <path d="..." />
          </g>
        </mask>
      </defs>
    </svg>
  );
};

export default YearMask;
