const AVATAR_PALETTE = [
  { bg: "bg-[#EAF0F9] dark:bg-[#1a2942]", color: "text-[#2A5DA6] dark:text-[#7ba7e0]" },
  { bg: "bg-[#F1EAFE] dark:bg-[#241c3b]", color: "text-[#7656D6] dark:text-[#9b85e0]" },
  { bg: "bg-[#E7F4F4] dark:bg-[#12302f]", color: "text-[#0E7C7B] dark:text-[#2dd4bf]" },
  { bg: "bg-[#FFF7E8] dark:bg-[#3b2d17]", color: "text-[#E9A23B] dark:text-[#f5b054]" },
  { bg: "bg-[#FBEAEA] dark:bg-[#3b1b1b]", color: "text-[#D64545] dark:text-[#e85d5d]" },
];

export function getAvatarTone(index: number) {
  return AVATAR_PALETTE[index % AVATAR_PALETTE.length];
}
