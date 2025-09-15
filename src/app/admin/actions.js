"use server";

import { createClient } from "@/lib/supabase/server";

export async function addTask(formData) {
  const supabase = await createClient();

  const data = {
    task: formData.get("task"),
  };

  const { error } = await supabase.from("tasks").insert(data);

  if (error) {
    console.log(error.message);
  }
}
