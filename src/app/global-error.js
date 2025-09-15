"use client"; // Error boundaries must be Client Components

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function GlobalError() {
  return (
    <html>
    <body>
    <h2>Something went wrong!</h2>
    <Button asChild>
      <Link href="/login">Go to login</Link>
    </Button>
    </body>
    </html>
  );
}
