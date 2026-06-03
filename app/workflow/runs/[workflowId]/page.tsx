
import { GetWorkflowExecutions } from "@/actions/workflows/getWorkflowExecutions";
import TopBar from "../../_components/topbar/Topbar";
import { Suspense } from "react";
import { InboxIcon, Loader2Icon } from "lucide-react";
import ExecutionsTable from "./_components/ExecutionsTable";

export default function ExecutionsPage({
  params,
}: {
  params: { workflowId: string };
}) {
  return (
    <div className="h-full w-full overflow-auto">
      <TopBar
        workflowId={params.workflowId}
        title={"All runs"}
        hideButtons
        subtitle="List of all your workflow runs"
      />
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-full w-full">
            <Loader2Icon size={30} className="animate-spin stroke-primary" />
          </div>
        }
      >
        <ExecutionsTableWrapper workflowId={params.workflowId} />
      </Suspense>
    </div>
  );
}

async function ExecutionsTableWrapper({ workflowId }: { workflowId: string }) {
  const executions = await GetWorkflowExecutions(workflowId);
  if (!executions) {
    return <div>No data</div>;
  }

  if (executions.length === 0) {
    return (
      <div className=" container w-full py-6">
        <div className="flex items-center justify-center flex-col h-full w-full gap-2">
          <div className="flex items-center justify-center bg-accent w-20 h-20 rounded-full">
            <InboxIcon size={40} className=" stroke-primary" />
          </div>
          <div className="flex flex-col gap-1 text-center">
            <p className="font-bold">
              No runs have been triggered yet for this workflow
            </p>
            <p className=" text-sm text-muted-foreground">
              You can trigger a new run in the editor page
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <div className=" container w-full py-6">
    <ExecutionsTable workflowId={workflowId} initialData={executions} />
  </div>;
}
