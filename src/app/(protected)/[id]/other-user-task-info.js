import OtherUserTaskCount from "@/app/(protected)/[id]/other-user-task-count";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { StatusBadge } from "@/components/status-badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Fragment } from "react";

export default function OtherUserTaskInfo({ tasksInfo }) {
  return (
    <Popover>
      <PopoverTrigger>
        <div
          className={
            "flex items-center justify-between border-1 border-white px-3 py-2 text-lg rounded-sm"
          }
        >
          {tasksInfo["profile"]["username"] || "Anon"}
          <OtherUserTaskCount
            totalTaskCount={tasksInfo["total_task_count"]}
            visibleTasks={tasksInfo["visible_tasks"]}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent>
        {Array.from({ length: tasksInfo["total_task_count"] }).map((_, i) => {
          const task = tasksInfo["visible_tasks"][i];

          return task ? (
            <div key={task["id"]}>
              {task["task"]["task"]}
              <StatusBadge className={"ml-1"} status={task["status"]} />
              <Separator className={"my-2"} />
            </div>
          ) : (
            <Fragment key={i + "not_ready"}>
              <div className={"grid grid-cols-[1fr_auto] items-center gap-2"}>
                <Skeleton className="h-4 w-full" />
                <StatusBadge className={"ml-1"} status={"not_ready"} />
              </div>
              <Separator className={"my-2"} />
            </Fragment>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
