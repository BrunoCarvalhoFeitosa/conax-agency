"use client";

interface StarIconProps {
  width: string;
  height: string;
  fill: string
}

const StarIcon = ({ width, height, fill }: StarIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M18.96 7.8418L12.6025 7.17041L10 1.33301L7.39746 7.17041L1.04004 7.8418L5.78857 12.1216L4.46289 18.374L10 15.1807L15.5371 18.374L14.2114 12.1216L18.96 7.8418Z"
        fill={fill}
      />
    </svg>
  );
}

export default StarIcon;
