import { HomeForm } from "@/app/(protected)/home/home-form";
import { SessionList } from "@/app/(protected)/home/session-list";
import { Card, CardContent } from "@/components/ui/card";

export default async function Home() {
  return (
    <Card>
      <CardContent>
        <HomeForm />
        <SessionList />
      </CardContent>
    </Card>
  );
}
