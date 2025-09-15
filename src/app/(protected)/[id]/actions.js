"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function handleTaskCompletionState(
  newCompletionState,
  taskId,
  sessionId,
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userId = user.id;

  const { error } = await supabase
    .from("session_tasks")
    .update({ status: newCompletionState })
    .match({
      session_id: sessionId,
      task_id: taskId,
      assigned_to: userId,
    });

  if (error) {
    console.log(error.message);
  }
}

export async function leaveSession(sessionId) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userId = user.id;

  const { error } = await supabase.from("session_users").delete().match({
    session_id: sessionId,
    user_id: userId,
  });

  if (error) {
    console.log(error.message);
    return;
  }

  redirect("/home");
}

export async function deleteSession(sessionId) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userId = user.id;

  const { error } = await supabase
    .from("sessions")
    .delete()
    .eq("id", sessionId);

  if (error) {
    console.log(error.message);
    return;
  }

  redirect("/home");
}
