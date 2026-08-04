export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
};

const MedicationIcon = ({
  size = 26,
  color = "currentColor",
  strokeWidth = 3.25,
  ...props
}: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M10.8333 2.1665H15.1666M13 6.49984V21.6665M8.66663 23.8332H17.3333"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <path
        d="M16.25 6.5H9.75004C8.55342 6.5 7.58337 7.47005 7.58337 8.66667V17.3333C7.58337 18.53 8.55342 19.5 9.75004 19.5H16.25C17.4467 19.5 18.4167 18.53 18.4167 17.3333V8.66667C18.4167 7.47005 17.4467 6.5 16.25 6.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

export default MedicationIcon;
