import { ArrowRight, ShieldAlert } from "lucide-react";

import Card from "@/components/shared/Card";

export default function QuickNotesCard() {
  return (
    <Card padding="p-5" className="gap-4">
      <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Quick Notes</h3>

      <div className="flex items-start gap-2.5 rounded-[10px] bg-warning-bg p-3.5">
        <ShieldAlert size={16} className="mt-0.5 shrink-0 text-warning" />
        <div className="flex flex-col gap-1.5">
          <p className="font-outfit text-[12.5px] text-warning">
            All users are required to comply with security policies. Enabling 2FA is strongly recommended for
            all admin and managerial roles.
          </p>
          <a
            href="#"
            className="inline-flex w-fit items-center gap-1 font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
          >
            View Security Policy
            <ArrowRight size={12} />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
        <div className="flex flex-col gap-1 rounded-[8px] bg-success-bg p-3">
          <span className="font-outfit text-[11px] font-semibold tracking-wide text-success uppercase">
            2FA Coverage
          </span>
          <span className="font-outfit text-[19px] font-bold text-success">67%</span>
          <span className="font-outfit text-[11px] text-success">of active users</span>
        </div>
        <div className="flex flex-col gap-1 rounded-[8px] bg-warning-bg p-3">
          <span className="font-outfit text-[11px] font-semibold tracking-wide text-warning uppercase">
            Pending Invites
          </span>
          <span className="font-outfit text-[19px] font-bold text-warning">5%</span>
          <span className="font-outfit text-[11px] text-warning">awaiting acceptance</span>
        </div>
      </div>
    </Card>
  );
}
