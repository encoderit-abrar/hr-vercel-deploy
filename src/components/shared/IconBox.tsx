type IconBoxProps = {
  bgColor?: string;
  borderColor?: string | null;
  action?: () => void;
  children: React.ReactNode;
};

export default function IconBox({
  bgColor = "bg-white",
  borderColor = null,
  action,
  children,
}: IconBoxProps) {
  return (
    <div
      onClick={action}
      className={`rounded-[11px] cursor-pointer p-[11px] ${bgColor} ${borderColor ? `border ${borderColor}` : ""} flex items-center justify-center`}
    >
      {children}
    </div>
  );
}
