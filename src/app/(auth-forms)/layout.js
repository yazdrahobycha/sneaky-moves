import { LoginForm } from "@/components/login-form";
import { getServerContext } from "@/lib/context-providers/get-server-context";
import { redirect } from "next/navigation";

export default async function Layout({ children }) {
  const { user, error } = await getServerContext();

  if (!error) {
    redirect("/home");
  }

  return children;
}
