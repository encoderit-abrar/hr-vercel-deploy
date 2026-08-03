import WidthContainer from "@/components/shared/WidthContainer";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import SectionHeading from "./common/SectionHeading";

const alerts = [
  {
    icon: AlertTriangle,
    title: "Missed medication",
    description: "Room 12 dose overdue by 15 min — escalated to the senior nurse.",
    iconBg: "bg-critical",
    cardBg: "bg-critical-bg",
    border: "border-[#F3D2D2]",
  },
  {
    icon: CalendarClock,
    title: "Certification expiring",
    description: "3 staff first-aid certificates renew within 14 days.",
    iconBg: "bg-warning",
    cardBg: "bg-warning-bg",
    border: "border-[#F3E1C4]",
  },
  {
    icon: CheckCircle2,
    title: "Shift fully covered",
    description: "Tonight's rota is complete across every unit.",
    iconBg: "bg-success",
    cardBg: "bg-success-bg",
    border: "border-[#CFE9DB]",
  },
  {
    icon: ClipboardList,
    title: "New care plan review",
    description: "2 residents due for their monthly plan review this week.",
    iconBg: "bg-info",
    cardBg: "bg-info-bg",
    border: "border-[#DDE3EC]",
  },
];

export default function SafetyAlertsSection() {
  return (
    <section className="bg-[#E7F4F4] py-14 lg:py-[88px]">
      <WidthContainer className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative flex overflow-hidden rounded-2xl bg-[linear-gradient(143deg,#E7F4F4_0%,#DCEBEB_100%)] shadow-[0px_24px_60px_0px_rgba(16,42,67,0.14)]">
          <div className="flex h-[260px] w-full items-center justify-center text-muted-foreground sm:h-[340px] lg:h-[442px]">
            Image
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-white/94 px-[15px] py-[11px] shadow-[0px_10px_30px_0px_rgba(16,42,67,0.08)] backdrop-blur-[3px]">
            <span className="flex size-[34px] items-center justify-center rounded-[9px] bg-success">
              <CheckCircle2 size={18} className="text-white" />
            </span>
            <div className="flex flex-col">
              <span className="font-manrope text-[11px] font-semibold text-muted-foreground">
                Compliance
              </span>
              <span className="font-manrope text-[14px] font-bold text-primary-navy-dark">
                98% on track
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[13px]">
          <SectionHeading
            align="left"
            tag="Stay ahead of risk"
            title="Real-time alerts that keep everyone safe"
            subtitle="MediFlow watches the details so your team doesn't have to — surfacing what needs attention the moment it matters, colour-coded by urgency."
            className="gap-[13px]"
            titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
            subtitleClassName="max-w-none text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
          />

          <div className="flex flex-col gap-3 pt-3">
            {alerts.map(
              ({ icon: Icon, title, description, iconBg, cardBg, border }) => (
                <div
                  key={title}
                  className={`group flex items-center gap-3.5 rounded-2xl border p-[18px] px-5 transition-colors duration-200 ${cardBg} ${border}`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-[11px] transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
                  >
                    <Icon size={20} className="text-white" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-outfit text-[15px] leading-[17.25px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
                      {title}
                    </span>
                    <span className="font-manrope text-[13.5px] leading-[21.6px] text-muted-foreground">
                      {description}
                    </span>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </WidthContainer>
    </section>
  );
}
