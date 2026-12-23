"use client";

interface ArrowUpIconProps {
  width: string;
  height: string;
  stroke: string
}

const ArrowUpIcon = ({ width, height, stroke }: ArrowUpIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M8.63945 15.8404C12.6159 15.8404 15.8395 12.6169 15.8395 8.64043C15.8395 4.66398 12.6159 1.44043 8.63945 1.44043C4.663 1.44043 1.43945 4.66398 1.43945 8.64043C1.43945 12.6169 4.663 15.8404 8.63945 15.8404Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.63965 11.1603V6.84033"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.47949 8.28012L8.63949 6.12012L10.7995 8.28012"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default ArrowUpIcon;
