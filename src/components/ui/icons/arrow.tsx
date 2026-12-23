"use client";

interface ArrowIconProps {
  width: string;
  height: string;
  fill: string
}

const ArrowIcon = ({ width, height, fill }: ArrowIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 12 12" fill="none"
    >
      <path
        xmlns="http://www.w3.org/2000/svg"
        d="M10.0799 1.44043V7.9085H9.36392V2.65767L1.94116 10.0804L1.43994 9.55535L8.83884 2.15645H3.58801V1.44043H10.0799Z"
        fill={fill}
      />
    </svg>
  )
}

export default ArrowIcon;
