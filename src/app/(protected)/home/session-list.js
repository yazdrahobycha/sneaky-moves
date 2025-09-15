import { getServerContext } from "@/lib/context-providers/get-server-context";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export async function SessionList() {
  const { user } = await getServerContext();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("session_users")
    .select("session:session_id(*)")
    .eq("user_id", user.id);

  if (error) {
    redirect("/error");
  }

  return (
    <div>
      <h2 className={"text-lg font-medium my-4"}>Your current sessions:</h2>
      <ul className={"flex flex-wrap gap-2"}>
        {data.map((sessionInfo) => {
          const session = sessionInfo["session"];

          return (
            <li key={session.id}>
              <Link
                className={
                  "border-2 border-border rounded-md text-md p-3 hover:bg-muted"
                }
                href={"/" + session.id}
              >
                {session.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
