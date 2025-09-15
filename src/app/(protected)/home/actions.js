"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getServerContext } from "@/lib/context-providers/get-server-context";

export async function createSession(formData) {
  const supabase = await createClient();

  const insertData = {
    name: formData.get("sessionName"),
  };

  const { error, data } = await supabase
    .from("sessions")
    .insert(insertData)
    .select();

  if (error) {
    console.log(error.message);
    redirect("/error");
  }

  redirect("/" + data[0]["id"]);
}

export async function joinSession(formData) {
  const supabase = await createClient();
  const { user } = await getServerContext();

  const sessionId = formData.get("sessionCode");

  console.log(
    "joining session with this user email: ",
    user["user_metadata"]["email"],
  );

  const data = {
    session_id: sessionId,
    user_id: user.id,
  };

  const { error } = await supabase.from("session_users").insert(data);

  if (error) {
    console.log(error.message);
    redirect("/error");
  }

  redirect("/" + sessionId);
}
