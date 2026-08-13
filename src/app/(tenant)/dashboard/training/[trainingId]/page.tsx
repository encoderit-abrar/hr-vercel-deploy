import { notFound } from "next/navigation";

import { getTrainingCourseById } from "../data";
import { TRAINING_TAB_IDS, type TrainingTabId } from "../trainingFormOptions";
import TrainingDetailHeader from "../components/TrainingDetailHeader";
import TrainingTabBar from "../components/TrainingTabBar";
import TrainingStatCards from "../components/TrainingStatCards";
import OverviewTab from "../components/tabs/OverviewTab";
import ContentTab from "../components/tabs/ContentTab";
import QuizTab from "../components/tabs/QuizTab";
import AssignmentsTab from "../components/tabs/AssignmentsTab";
import CompletionsTab from "../components/tabs/CompletionsTab";
import CertificatesTab from "../components/tabs/CertificatesTab";
import HistoryTab from "../components/tabs/HistoryTab";

function isTrainingTabId(value: string | undefined): value is TrainingTabId {
  return TRAINING_TAB_IDS.includes(value as TrainingTabId);
}

export default async function TrainingDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ trainingId: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { trainingId } = await params;
  const { tab } = await searchParams;

  const course = getTrainingCourseById(trainingId);
  if (!course) notFound();

  const activeTab: TrainingTabId = isTrainingTabId(tab) ? tab : "overview";

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <TrainingDetailHeader course={course} />
      <TrainingStatCards stats={course.stats} />
      <TrainingTabBar trainingId={course.id} activeTab={activeTab} />

      {activeTab === "overview" && <OverviewTab course={course} />}
      {activeTab === "content" && <ContentTab course={course} />}
      {activeTab === "quiz" && <QuizTab course={course} />}
      {activeTab === "assignments" && <AssignmentsTab course={course} />}
      {activeTab === "completions" && <CompletionsTab course={course} />}
      {activeTab === "certificates" && <CertificatesTab course={course} />}
      {activeTab === "history" && <HistoryTab course={course} />}
    </div>
  );
}
