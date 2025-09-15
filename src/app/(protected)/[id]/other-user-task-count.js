export default function OtherUserTaskCount({ totalTaskCount, visibleTasks }) {
  const inProgress = totalTaskCount - visibleTasks.length;
  let failed = 0;
  let completed = 0;

  for (let i = 0; i < visibleTasks.length; i++) {
    if (visibleTasks[i]["status"] === "completed") {
      completed++;
    } else if (visibleTasks[i]["status"] === "failed") {
      failed++;
    }
  }

  return (
    <div className={"flex gap-2"}>
      <div
        className={
          "bg-red-600/10 dark:bg-red-600/20 hover:bg-red-600/10 text-red-500 border-red-600/60 w-5 rounded-sm"
        }
      >
        {completed}
      </div>
      <div
        className={
          "bg-emerald-600/10 dark:bg-emerald-600/20 hover:bg-emerald-600/10 text-emerald-500 border-emerald-600/60 w-5 rounded-sm"
        }
      >
        {failed}
      </div>
      <div
        className={
          "bg-amber-600/10 dark:bg-amber-600/20 hover:bg-amber-600/10 text-amber-500 border-amber-600/60 w-5 rounded-sm"
        }
      >
        {inProgress}
      </div>
    </div>
  );
}
