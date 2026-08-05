import { Layers } from "lucide-react";
import type { ReactNode } from "react";

import { ModalBody } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalSection from "@/components/shared/modal/ModalSection";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { PlanSubscription, SubscriptionStatus } from "../data";
import { PLAN_FEATURE_GROUPS, type Plan } from "../planData";

export interface PlanSubscriptionViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscription?: PlanSubscription;
  plans: Plan[];
}

const STATUS_TAG_VARIANT: Record<
  SubscriptionStatus,
  "success" | "neutral" | "danger"
> = {
  Active: "success",
  Trial: "neutral",
  Suspended: "danger",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

function ViewField({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[12.5px] font-medium text-muted-foreground">
        {label}
      </span>
      <span className="font-outfit text-[14px] break-words text-foreground">
        {value || "—"}
      </span>
    </div>
  );
}

export default function PlanSubscriptionViewModal({
  open,
  onOpenChange,
  subscription,
  plans,
}: PlanSubscriptionViewModalProps) {
  if (!subscription) return null;

  const planDetails = plans.find((plan) => plan.name === subscription.plan);
  const enabledGroups = planDetails
    ? PLAN_FEATURE_GROUPS.map((group) => ({
        id: group.id,
        label: group.label,
        enabledCount: group.services.filter(
          (service) => planDetails.features[service.id],
        ).length,
        totalCount: group.services.length,
      })).filter((group) => group.enabledCount > 0)
    : [];

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md">
      <ModalHeader
        icon={<Layers />}
        title={subscription.plan}
        badge={
          <Tags variant={STATUS_TAG_VARIANT[subscription.status]}>
            {subscription.status}
          </Tags>
        }
        description={
          planDetails?.description ??
          `${subscription.billingCycle} billing`
        }
      />

      <ModalBody className="flex-col gap-4">
        <ModalSection title="Subscription Details">
          <ViewField label="Billing Cycle" value={subscription.billingCycle} />
          <ViewField
            label="Seats"
            value={`${subscription.seatsUsed.toLocaleString()} / ${
              subscription.seatsTotal
                ? subscription.seatsTotal.toLocaleString()
                : "Unlimited"
            }`}
          />
          <ViewField label="Renewal Date" value={subscription.renewalDate} />
          <ViewField label="MRR" value={currencyFormatter.format(subscription.mrr)} />
          <ViewField
            label="Status"
            value={
              <Tags variant={STATUS_TAG_VARIANT[subscription.status]}>
                {subscription.status}
              </Tags>
            }
          />
        </ModalSection>

        {planDetails && (
          <ModalSection title="Plan Details">
            <ViewField label="Plan Type" value={planDetails.type} />
            <ViewField label="Plan Code" value={planDetails.code} />
            <ViewField
              label="Monthly Price"
              value={
                planDetails.monthlyPrice
                  ? currencyFormatter.format(Number(planDetails.monthlyPrice))
                  : "Custom"
              }
            />
            <ViewField
              label="Annual Price"
              value={
                planDetails.annualPrice
                  ? currencyFormatter.format(Number(planDetails.annualPrice))
                  : "Custom"
              }
            />
            <ViewField label="Trial Period" value={planDetails.trialPeriod} />
            <ViewField
              label="Max Locations"
              value={planDetails.maxLocations || "Unlimited"}
            />
            <ViewField
              label="Max Clients"
              value={planDetails.maxClients || "Unlimited"}
            />
            <ViewField
              label="Storage Limit"
              value={
                planDetails.storageLimitGb
                  ? `${planDetails.storageLimitGb} GB`
                  : "Unlimited"
              }
            />
            <ViewField
              label="Recommended"
              value={planDetails.recommended ? "Yes" : "No"}
            />
            <ViewField
              label="Residence Type"
              value={planDetails.residenceTypes.join(", ")}
            />
          </ModalSection>
        )}

        {planDetails && (
          <ModalSection
            title="Features & Services Included"
            contentClassName="grid-cols-1 sm:grid-cols-2"
          >
            {enabledGroups.length > 0 ? (
              enabledGroups.map((group) => (
                <div key={group.id} className="flex flex-col gap-1">
                  <span className="font-outfit text-[14px] font-medium text-foreground">
                    {group.label}
                  </span>
                  <span className="font-outfit text-[12.5px] text-muted-foreground">
                    {group.enabledCount} of {group.totalCount} services enabled
                  </span>
                </div>
              ))
            ) : (
              <span className="font-outfit text-[14px] text-muted-foreground">
                No features enabled.
              </span>
            )}
          </ModalSection>
        )}
      </ModalBody>

      <ModalFooter
        right={
          <Button
            type="button"
            variant="admin-outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        }
      />
    </Modal>
  );
}
