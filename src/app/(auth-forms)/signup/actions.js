"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function signup(email, password, username) {
  const supabase = await createClient();

  const data = {
    email,
    password,
    options: {
      data: {
        username,
      },
    },
  };

  const { error } = await supabase.auth.signUp(data);

  if (error) {
    return error;
  }
}
