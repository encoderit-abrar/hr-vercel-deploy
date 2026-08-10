import {
  AppWindow,
  ArrowRight,
  CreditCard,
  Database,
  HardDrive,
  Mail,
} from "lucide-react";

const SERVICES = [
  {
    icon: AppWindow,
    title: "Application",
    description: "Web application and APIs",
  },
  {
    icon: Database,
    title: "Database",
    description: "Primary database cluster",
  },
  {
    icon: HardDrive,
    title: "Storage",
    description: "File storage and backups",
  },
  {
    icon: Mail,
    title: "Email Service",
    description: "Transactional email delivery",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description: "Payment gateway services",
  },
];

export default function SystemHealthCard() {
  return (
    <div className="flex w-full shrink-0 flex-col items-stretch rounded-[10px] border border-c-eee bg-card px-[22px] py-5 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.04)] lg:w-[420px]">
      <div className="flex items-center justify-between gap-3 pb-4">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          System Health
        </h3>

        <div className="flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1">
          <span className="size-1.5 rounded-full bg-success" />
          <span className="text-[12.5px] font-semibold text-success-strong">
            All Systems Operational
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        {SERVICES.map((service, index) => (
          <div
            key={service.title}
            className={`flex items-center gap-3 py-3 ${
              index !== SERVICES.length - 1
                ? "border-b border-[#EEF1F4] dark:border-border"
                : ""
            }`}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#F1F5F9] dark:bg-muted">
              <service.icon size={18} className="text-primary-navy-dark" />
            </div>

            <div className="flex flex-1 flex-col gap-px">
              <span className="text-[13.5px] font-semibold text-primary-navy-dark">
                {service.title}
              </span>
              <span className="text-xs text-info">{service.description}</span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" />
              <span className="text-[12.5px] font-semibold text-success-strong">
                Operational
              </span>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mt-3.5 flex h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E4E8ED] dark:border-border bg-[#F7F9FB] dark:bg-muted text-sm font-medium text-primary transition-colors hover:bg-muted"
      >
        View System Status
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
