import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import MedicationIcon from "@/components/icons/MedicationIcon";
import {
  AlertTriangle,
  BarChart3,
  CalendarClock,
  Clock,
  GraduationCap,
  NotebookPen,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import FeatureCard from "../homePage/common/FeatureCard";

const features = [
  {
    icon: <CalendarClock className="size-[26px]" />,
    title: "Schedule",
    description:
      "Drag-and-drop rota planning with shift templates, availability tracking and automatic gap alerts to keep every unit covered.",
  },
  {
    icon: <Clock className="size-[26px]" />,
    title: "Attendance",
    description:
      "Geo-verified clock in/out, break tracking and real-time presence so you always know who's on shift right now.",
  },
  {
    icon: <NotebookPen className="size-[26px]" />,
    title: "Daily Logs",
    description:
      "Structured, person-centred note templates capture care consistently and keep records inspection-ready at all times.",
  },
  {
    icon: <AlertTriangle className="size-[26px]" />,
    title: "Incidents",
    description:
      "Structured reporting with severity levels, escalation workflows and a tamper-proof, timestamped audit trail.",
  },
  {
    icon: <MedicationIcon size={26} />,
    title: "MAR (Medication)",
    description:
      "Electronic medication charts with dose alerts, digital sign-offs and a complete history for every resident.",
  },
  {
    icon: <GraduationCap className="size-[26px]" />,
    title: "Training",
    description:
      "Assign courses, track certifications and get automatic renewal reminders so your team stays fully compliant.",
  },
  {
    icon: <BarChart3 className="size-[26px]" />,
    title: "Reports",
    description:
      "Live dashboards and one-click regulatory reports turn everyday data into clear evidence of quality care.",
  },
  {
    icon: <Wallet className="size-[26px]" />,
    title: "Finance",
    description:
      "Invoicing, funding tracking and payroll-ready timesheets keep the numbers accurate without the spreadsheet sprawl.",
  },
  {
    icon: <Users className="size-[26px]" />,
    title: "Clients",
    description:
      "Rich resident profiles bring care plans, contacts, preferences and history together in one trusted record.",
  },
  {
    icon: <UserCog className="size-[26px]" />,
    title: "Staff",
    description:
      "Manage your whole team — roles, documents, availability and performance — from a single secure hub.",
  },
];

export default function FeatureGridSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}

        <div className="flex flex-col justify-center gap-2 rounded-5xl border border-border bg-[linear-gradient(167deg,#16293F_0%,#0B2033_100%)] p-7 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <h3 className="font-outfit text-[19px] leading-[21.85px] font-semibold tracking-[-0.02em] text-white">
            And it all connects.
          </h3>
          <p className="text-[14.5px] leading-[23.2px] text-white/82">
            Every module shares one record, so information flows
            automatically and nothing falls through the cracks.
          </p>
          <Button
            variant="outline"
            className="mt-4 w-fit border-white/20 bg-white px-[18px] py-2.5 text-primary-navy-dark"
          >
            Try it free
          </Button>
        </div>
      </WidthContainer>
    </section>
  );
}
