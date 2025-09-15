import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const LandingHero = () => {
  return (
    <div className="absolute top-0 left-0 min-h-screen min-w-screen flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        <Badge
          variant="secondary"
          className="rounded-full py-1 border-border"
          asChild
        >
          <Link href="#">
            Just released v1.0.0 <ArrowUpRight className="ml-1 size-4" />
          </Link>
        </Badge>
        <h1
          className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
          Sneaky Moves
        </h1>
        <p className="mt-6 md:text-lg">
          Play the Game Where No One Can Trust Anyone. Complete secret missions, trick your friends, and stay under the
          radar. Can you finish your missions before
          someone catches you?
        </p>
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button asChild size="lg" className="rounded-full text-base">
            <Link href="/signup">
              Play Now <ArrowUpRight className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LandingHero;
