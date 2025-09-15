"use client";

import * as React from "react";
import { CheckIcon, ClipboardIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export async function copyToClipboardWithMeta(value) {
  await navigator.clipboard.writeText(value);
}

export function CopyButton({
  value,
  children = "Copy",
  className,
  variant = "ghost",
  iconSize = 24,
  ...props
}) {
  const [hasCopied, setHasCopied] = React.useState(false);

  React.useEffect(() => {
    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  }, [hasCopied]);

  return (
    <Button
      size="icon"
      variant={variant}
      className={cn("hover:bg-zinc-700 hover:text-zinc-50 p-2", className)}
      onClick={async () => {
        await copyToClipboardWithMeta(value);
        setHasCopied(true);
      }}
    >
      <span className="sr-only">{children}</span>
      {hasCopied ? (
        <CheckIcon size={iconSize} />
      ) : (
        <ClipboardIcon size={iconSize} />
      )}
    </Button>
  );

  // return (
  //   <button
  //     className={cn("hover:bg-zinc-700 hover:text-zinc-50", className)}
  //     onClick={async () => {
  //       await copyToClipboardWithMeta(value);
  //       setHasCopied(true);
  //     }}
  //     {...props}
  //   >
  //     <span className="sr-only">{children}</span>
  //     {hasCopied ? (
  //       <CheckIcon size={iconSize} />
  //     ) : (
  //       <ClipboardIcon size={iconSize} />
  //     )}
  //   </button>
  // );
}
