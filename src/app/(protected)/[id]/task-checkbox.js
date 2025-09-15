"use client";
import { useState } from "react";
import { handleTaskCompletionState } from "@/app/(protected)/[id]/actions";
import { statusTypes } from "@/lib/enums";
import { Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "@/components/status-badge";
import { Label } from "@/components/ui/label";

export default function TaskWithDropdown({ taskId, text, status, sessionId }) {
  const [statusState, setStatusState] = useState(status);

  return (
    <div
      className={
        "grid grid-cols-[1fr_auto] items-center gap-1 py-4 px-3 border-1 border-white rounded-sm"
      }
    >
      <Label htmlFor={taskId}>{text}</Label>
      <DropdownMenu id={taskId}>
        <DropdownMenuTrigger className={"focus:outline-none"}>
          <StatusBadge status={statusState} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-36" align="start">
          <DropdownMenuLabel>Task Status</DropdownMenuLabel>
          {Object.values(statusTypes).map((statusEnumValue) => (
            <DropdownMenuItem
              key={statusEnumValue}
              onClick={async () => {
                setStatusState(statusEnumValue);
                await handleTaskCompletionState(
                  statusEnumValue,
                  taskId,
                  sessionId,
                );
              }}
            >
              <StatusBadge status={statusEnumValue} />
              {statusState === statusEnumValue && <Check className="ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  return (
    <p>
      <label>
        {text}:{" "}
        <select
          value={statusState}
          onChange={async (e) => {
            setStatusState(e.target.value);
            await handleTaskCompletionState(e.target.value, taskId, sessionId);
          }}
        >
          <option value={statusTypes.notReady}>{statusTypes.notReady}</option>
          <option value={statusTypes.completed}>{statusTypes.completed}</option>
          <option value={statusTypes.failed}>{statusTypes.failed}</option>
        </select>
      </label>
    </p>
  );
}
