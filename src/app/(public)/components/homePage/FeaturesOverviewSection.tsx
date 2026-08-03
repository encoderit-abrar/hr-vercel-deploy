import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CalendarClock,
  Clock,
  NotebookPen,
  Pill,
} from "lucide-react";
import FeatureCard from "./common/FeatureCard";

const features = [
  {
    icon: <CalendarClock className="size-[26px]" />,
    title: "Smart Scheduling",
    description:
      "Build rotas in minutes, fill gaps automatically and keep every shift covered with drag-and-drop ease.",
  },
  {
    icon: <Clock className="size-[26px]" />,
    title: "Attendance & Time",
    description:
      "Clock in from any device, track hours accurately and export timesheets to payroll in a single click.",
  },
  {
    icon: <NotebookPen className="size-[26px]" />,
    title: "Daily Logs",
    description:
      "Capture person-centred notes with structured templates that keep records consistent and audit-ready.",
  },
  {
    icon: <AlertTriangle className="size-[26px]" />,
    title: "Incident Reporting",
    description:
      "Log, escalate and resolve incidents with clear workflows and a complete, timestamped trail.",
  },
  {
    icon: <Pill className="size-[26px]" />,
    title: "Medication (MAR)",
    description:
      "Electronic MAR charts reduce errors with alerts, sign-offs and a full history for every resident.",
  },
  {
    icon: <BarChart3 className="size-[26px]" />,
    title: "Reports & Insights",
    description:
      "Turn everyday data into clear dashboards that surface trends and prove outcomes to regulators.",
  },
];

export default function FeaturesOverviewSection() {
  return (
    <section className="py-14 lg:py-20">
      <WidthContainer className="flex flex-col items-center gap-11">
        <div className="flex max-w-[680px] flex-col items-center gap-[13px]">
          <Tags
            variant="success"
            className="px-[14px] py-[7px] text-[12.5px] tracking-[0.064em] uppercase"
          >
            Everything in one place
          </Tags>
          <h2 className="text-center font-outfit text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-primary-navy-dark sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]">
            One platform for the whole care journey
          </h2>
          <p className="max-w-[640px] text-center text-[16px] leading-[25.6px] text-muted-foreground sm:text-[18px] sm:leading-[28.8px]">
            From the first shift to the final report, MediFlow connects every
            part of your operation with tools your team will actually enjoy
            using.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        <Button variant="default" className="px-[26px] py-3">
          Explore all features <ArrowRight />
        </Button>
      </WidthContainer>
    </section>
  );
}
