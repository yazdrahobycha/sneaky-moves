import { HomeIcon, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NavigationBar() {
  return (
    <nav className="mb-3">
      <ul className="flex justify-between">
        <li>
          <Button className="py-5" variant="ghost" asChild>
            <Link href="/home">
              <HomeIcon />
            </Link>
          </Button>
        </li>
        <li>
          <Button className="py-5" variant="ghost" asChild>
            <Link href="/account">
              <Settings />
            </Link>
          </Button>
        </li>
      </ul>
    </nav>
  );
}
