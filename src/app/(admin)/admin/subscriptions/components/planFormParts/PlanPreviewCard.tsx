import { TOTAL_FEATURE_SERVICE_COUNT, type PlanFormValues } from "../../planData";

function formatMoney(value: string) {
  const numeric = Number(value);
  if (!value || Number.isNaN(numeric)) return null;
  return numeric.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export default function PlanPreviewCard({ values }: { values: PlanFormValues }) {
  const enabledCount = Object.values(values.features).filter(Boolean).length;
  const monthly = formatMoney(values.monthlyPrice);
  const annual = formatMoney(values.annualPrice ?? "");

  return (
    <div className="overflow-hidden rounded-[16px] border border-border bg-card shadow-[0px_2px_8px_0px_rgba(20,40,70,0.05)]">
      <div className="flex flex-col gap-0.5 bg-[linear-gradient(149deg,#1C2E4A_0%,#24406B_100%)] p-4">
        <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-2.5 py-1 font-outfit text-[10.5px] font-bold tracking-wide text-white uppercase">
          {values.type} Plan
        </span>
        <span className="pt-2 font-outfit text-[19px] font-bold text-white">
          {values.name || "Untitled Plan"}
        </span>
        <div className="flex items-baseline gap-1.5 pt-1.5">
          <span className="font-outfit text-[28px] font-extrabold tracking-tight text-white">
            {monthly ? `$${monthly}` : "Custom"}
          </span>
          {monthly && (
            <span className="font-outfit text-[13px] text-white/70">/ month</span>
          )}
        </div>
        {annual && (
          <span className="pt-1 font-outfit text-[12px] text-white/65">
            ${annual} billed {values.billingCycle.toLowerCase()}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-3 p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Seats</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxSeats || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Locations</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxLocations || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Clients</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.maxClients || "Unlimited"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[11px] text-muted-foreground">Storage</span>
          <span className="font-outfit text-[14px] font-semibold text-foreground">
            {values.storageLimitGb ? `${values.storageLimitGb} GB` : "Unlimited"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F0F2F5] dark:border-border px-4 py-3">
        <span className="font-outfit text-[12.5px] text-muted-foreground">
          Features enabled
        </span>
        <span className="font-outfit text-[13px] font-bold text-secondary">
          {enabledCount} of {TOTAL_FEATURE_SERVICE_COUNT}
        </span>
      </div>
    </div>
  );
}
