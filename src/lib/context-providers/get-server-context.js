import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export const getServerContext = cache(async () => {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.log(error.message);
    return { user: null, error };
  }

  return { user, error };
});
