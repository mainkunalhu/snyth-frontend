import React from "react";

interface CustomLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const CustomLogo: React.FC<CustomLogoProps> = ({ size = 100, ...props }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="38" width="25" height="100" fill="#D0876C" />
      <rect
        x="13"
        y="70"
        width="15"
        height="50"
        transform="rotate(-90 13 70)"
        fill="#D0876C"
      />
      <rect
        x="38"
        y="30"
        width="15"
        height="50"
        transform="rotate(-90 38 30)"
        fill="#D0876C"
      />
      <rect
        y="55"
        width="25"
        height="100"
        transform="rotate(-90 0 55)"
        fill="#D0876C"
      />
    </svg>
  );
};

export default CustomLogo;
