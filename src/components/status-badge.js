import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_MAP = {
  not_ready: {
    label: "In Progress",
    variant: "secondary",
    customClassname:
      "bg-amber-600/10 dark:bg-amber-600/20 hover:bg-amber-600/10 text-amber-500 border-amber-600/60",
    dotClassname: "bg-amber-500",
  },
  completed: {
    label: "Done",
    variant: "default",
    customClassname:
      "bg-emerald-600/10 dark:bg-emerald-600/20 hover:bg-emerald-600/10 text-emerald-500 border-emerald-600/60",
    dotClassname: "bg-emerald-500",
  },
  failed: {
    label: "Failed",
    variant: "destructive",
    customClassname:
      "bg-red-600/10 dark:bg-red-600/20 hover:bg-red-600/10 text-red-500 border-red-600/60",
    dotClassname: "bg-red-500",
  },
};

export function StatusBadge({ status, className }) {
  const normalized = (status ?? "").toLowerCase().trim();

  const mapped = STATUS_MAP[normalized];

  const label = mapped.label ? mapped.label : "Unknown";
  const variant = mapped.variant ?? "outline";
  const customClassname = mapped.customClassname ?? "";
  const dotClassname = mapped.dotClassname ?? "";

  return (
    <Badge
      className={cn(customClassname, className, "shadow-none rounded-full")}
      variant={variant}
    >
      <div className={cn(dotClassname, "h-1.5 w-1.5 rounded-full mr-2")} />
      {label}
    </Badge>
  );
}
