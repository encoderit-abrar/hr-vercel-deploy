import { useId } from "react";

export default function StaffModalIcon() {
  const gradientId = useId();

  return (
    <svg width="100%" height="100%" viewBox="0 0 46 46" fill="none">
      <rect width="46" height="46" rx="12" fill={`url(#${gradientId})`} />
      <path
        d="M26.6668 31.25V29.4167C26.6668 28.4442 26.2805 27.5116 25.5929 26.8239C24.9053 26.1363 23.9726 25.75 23.0002 25.75H17.5002C16.5277 25.75 15.5951 26.1363 14.9074 26.8239C14.2198 27.5116 13.8335 28.4442 13.8335 29.4167V31.25"
        stroke="white"
        strokeWidth={1.83333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.2502 22.0833C22.2752 22.0833 23.9168 20.4417 23.9168 18.4167C23.9168 16.3916 22.2752 14.75 20.2502 14.75C18.2251 14.75 16.5835 16.3916 16.5835 18.4167C16.5835 20.4417 18.2251 22.0833 20.2502 22.0833Z"
        stroke="white"
        strokeWidth={1.83333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.4165 19.333V24.833M32.1665 22.083H26.6665"
        stroke="white"
        strokeWidth={1.83333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="46"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1E3A5F" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
      </defs>
    </svg>
  );
}
