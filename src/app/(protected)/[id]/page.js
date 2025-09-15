import { createClient } from "@/lib/supabase/server";
import UserTasks from "@/app/(protected)/[id]/user-tasks";
import { deleteSession, leaveSession } from "@/app/(protected)/[id]/actions";
import { getServerContext } from "@/lib/context-providers/get-server-context";
import { statusTypes } from "@/lib/enums";
import { CopyButton } from "@/components/copy-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import OtherUserTaskInfo from "@/app/(protected)/[id]/other-user-task-info";
import { Button } from "@/components/ui/button";
import { color } from "motion";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { user } = await getServerContext();

  const { data, error } = await supabase.rpc("get_session_page_data", {
    p_session_id: id,
  });

  if (error) {
    redirect("/home");
  }

  const sessionCreatorId = data["session"]["created_by"];

  // Bind the Server Action with sessionId
  const boundLeaveSession = async () => {
    "use server";
    await leaveSession(id);
  };

  const boundDeleteSession = async () => {
    "use server";
    await deleteSession(id);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl flex justify-between items-center">
          {data["session"]["name"]}
          <CopyButton iconSize={32} value={id}>
            Copy session invite
          </CopyButton>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Separator />
        <h2 className={"text-lg font-medium my-4"}>Other Participants</h2>
        <div className={"flex flex-col gap-4"}>
          {data["users"].length > 1 ? (
            data["users"].map((taskUser) => {
              if (user["id"] !== taskUser["id"]) {
                return (
                  <OtherUserTaskInfo
                    key={taskUser["id"]}
                    tasksInfo={taskUser}
                  />
                );
              }
            })
          ) : (
            <p className="text-muted-foreground">
              No other participants yet...
            </p>
          )}
        </div>
        <Separator className={"mt-6"} />
        <h2 className={"text-lg font-medium my-4"}>Your Tasks</h2>
        <div className={"mb-4"}>
          <UserTasks userTasks={data["current_user_tasks"]} sessionId={id} />
        </div>
        {sessionCreatorId === user["id"] ? (
          <form action={boundDeleteSession}>
            <Button type="submit">Delete Session</Button>
          </form>
        ) : (
          <form action={boundLeaveSession}>
            <Button type="submit">Leave Session</Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
