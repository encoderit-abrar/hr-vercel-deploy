/**
 * The Add/Edit User modal header icon — a fixed teal badge with drop shadow.
 * Figma's source SVG is an 84x84 canvas but the visible badge is only the
 * 52x52 rect at (16,10) — the rest is empty margin reserved for the
 * drop-shadow blur. Rendered at native 84x84 size (not scaled down to fit a
 * small container, which produces a tiny/blurry icon) and windowed through a
 * 52x52 parent so the badge fills its slot while the shadow bleeds out
 * naturally. `shape-rendering="crispEdges"` from the Figma export is
 * intentionally dropped — it disables anti-aliasing and makes the rounded
 * corners look pixelated.
 */
export default function UserModalIcon() {
  return (
    <span className="relative block size-[52px]">
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-2.5 -left-4 !size-[84px] max-w-none"
      >
        <g filter="url(#filter0_d_583_6382)">
          <rect x="16" y="10" width="52" height="52" rx="15" fill="#14807B" />
          <path
            d="M46.3337 45.75V43.5833C46.3337 42.4341 45.8771 41.3319 45.0645 40.5192C44.2518 39.7065 43.1496 39.25 42.0003 39.25H35.5003C34.3511 39.25 33.2489 39.7065 32.4362 40.5192C31.6235 41.3319 31.167 42.4341 31.167 43.5833V45.75"
            stroke="white"
            strokeWidth="2.16667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M38.7503 34.9167C41.1436 34.9167 43.0837 32.9766 43.0837 30.5833C43.0837 28.1901 41.1436 26.25 38.7503 26.25C36.3571 26.25 34.417 28.1901 34.417 30.5833C34.417 32.9766 36.3571 34.9167 38.7503 34.9167Z"
            stroke="white"
            strokeWidth="2.16667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49.583 31.667V38.167M52.833 34.917H46.333"
            stroke="white"
            strokeWidth="2.16667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <filter id="filter0_d_583_6382" x="0" y="0" width="84" height="84" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset dy="6" />
            <feGaussianBlur stdDeviation="8" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.0784314 0 0 0 0 0.501961 0 0 0 0 0.482353 0 0 0 0.28 0" />
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_583_6382" />
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_583_6382" result="shape" />
          </filter>
        </defs>
      </svg>
    </span>
  );
}
