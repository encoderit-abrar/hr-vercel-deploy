"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import PlanFormModal from "./components/PlanFormModal";
import PlanSubscriptionsTable from "./components/PlanSubscriptionsTable";
import PlanSubscriptionViewModal from "./components/PlanSubscriptionViewModal";
import { INITIAL_SUBSCRIPTIONS, type PlanSubscription } from "./data";
import { INITIAL_PLANS, type Plan } from "./planData";

interface PlanModalState {
  mode: "create" | "edit";
  plan?: Plan;
}

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<PlanSubscription[]>(
    INITIAL_SUBSCRIPTIONS,
  );
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS);
  const [viewingSubscription, setViewingSubscription] =
    useState<PlanSubscription | null>(null);
  const [deletingSubscription, setDeletingSubscription] =
    useState<PlanSubscription | null>(null);

  const [planModal, setPlanModal] = useState<PlanModalState | null>(null);

  const handleConfirmDeleteSubscription = () => {
    if (!deletingSubscription) return;
    setSubscriptions((prev) =>
      prev.filter((existing) => existing.id !== deletingSubscription.id),
    );
  };

  const handleEditSubscription = (subscription: PlanSubscription) => {
    const plan = plans.find((existing) => existing.name === subscription.plan);
    setPlanModal({ mode: "edit", plan });
  };

  const handleSubmitPlan = (plan: Plan, mode: "create" | "edit") => {
    setPlans((prev) =>
      mode === "edit"
        ? prev.map((existing) => (existing.id === plan.id ? plan : existing))
        : [...prev, plan],
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Plans & Subscriptions">
        <Button
          variant="admin"
          onClick={() => setPlanModal({ mode: "create" })}
        >
          <Plus size={16} />
          New Plan
        </Button>
      </PageHeading>

      <PlanSubscriptionsTable
        data={subscriptions}
        onView={setViewingSubscription}
        onEdit={handleEditSubscription}
        onDelete={setDeletingSubscription}
      />

      <PlanFormModal
        open={planModal !== null}
        onOpenChange={(open) => {
          if (!open) setPlanModal(null);
        }}
        mode={planModal?.mode ?? "create"}
        plan={planModal?.plan}
        onSubmitPlan={handleSubmitPlan}
      />

      <PlanSubscriptionViewModal
        open={viewingSubscription !== null}
        onOpenChange={(open) => {
          if (!open) setViewingSubscription(null);
        }}
        subscription={viewingSubscription ?? undefined}
        plans={plans}
      />

      <ConfirmDialog
        open={deletingSubscription !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingSubscription(null);
        }}
        onConfirm={handleConfirmDeleteSubscription}
        tone="danger"
        title={`Cancel ${deletingSubscription?.plan ?? "this"} subscription?`}
        description="This will cancel this plan subscription. This action cannot be undone."
        confirmLabel="Cancel Subscription"
      />
    </div>
  );
}
