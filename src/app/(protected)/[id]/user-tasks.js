import TaskWithDropdown from "@/app/(protected)/[id]/task-checkbox";

export default function UserTasks({ userTasks, sessionId }) {
  return (
    <div className={"flex flex-col gap-4"}>
      {userTasks.map((task) => {
        return (
          <TaskWithDropdown
            key={task["id"]}
            sessionId={sessionId}
            taskId={task["id"]}
            text={task["task"]["task"]}
            status={task["status"]}
          />
        );
      })}
    </div>
  );
}
