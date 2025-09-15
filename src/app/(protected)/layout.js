import { redirect } from "next/navigation";
import UserProvider from "@/lib/context-providers/user-provider";
import { HomeIcon, Settings } from "lucide-react";
import { getServerContext } from "@/lib/context-providers/get-server-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import NavigationBar from "@/components/navigation-bar";

export default async function ProtectedLayout({ children }) {
  const { user } = await getServerContext();

  if (!user) {
    redirect("/login");
  }

  return (
    <UserProvider user={user}>
      <div>
        <NavigationBar />
        {children}
      </div>
    </UserProvider>
  );
}
