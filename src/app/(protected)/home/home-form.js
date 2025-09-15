import { createSession, joinSession } from "@/app/(protected)/home/actions";
import { getServerContext } from "@/lib/context-providers/get-server-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export async function HomeForm() {
  const { user } = await getServerContext();

  return (
    <div className={"flex flex-col gap-6"}>
      <form
        className={"grid grid-cols-5 items-center gap-2"}
        action={createSession}
      >
        <Input
          required
          id="sessionName"
          name="sessionName"
          type="text"
          placeholder="Session Name"
          className={"col-span-3"}
        />
        <Button className={"col-span-2"} type="submit">
          Create Session
        </Button>
      </form>
      <form
        className={"grid grid-cols-5 items-center gap-2"}
        action={joinSession}
      >
        <Input
          required
          id="sessionCode"
          name="sessionCode"
          type="text"
          placeholder="Session Code"
          className={"col-span-3"}
        />
        <Button className={"col-span-2"} type="submit">
          Join Session
        </Button>
      </form>
    </div>
  );
}
