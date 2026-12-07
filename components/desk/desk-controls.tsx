import { Archive, Pause, Play, RotateCcw, Trash2 } from "lucide-react";
import { deleteDesk, runNow, setDeskStatus } from "@/app/actions/desks";
import { ActionButton } from "@/components/ui/action-button";
import type { Desk } from "@/shared/types";

export function DeskControls({ desk, busy }: { desk: Desk; busy: boolean }) {
  return (
    <div className="flex flex-wrap items-start gap-2">
      {desk.status !== "archived" ? (
        <>
          <ActionButton action={runNow.bind(null, desk.id)} disabled={busy}>
            <Play className="size-3.5" />
            {busy ? "Researching…" : "Run now"}
          </ActionButton>
          <ActionButton action={setDeskStatus.bind(null, desk.id, desk.status === "paused" ? "active" : "paused")} variant="secondary">
            {desk.status === "paused" ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            {desk.status === "paused" ? "Resume" : "Pause"}
          </ActionButton>
          <ActionButton
            action={setDeskStatus.bind(null, desk.id, "archived")}
            variant="secondary"
            confirm="Archive this desk? It stops running and leaves the public directory."
          >
            <Archive className="size-3.5" />
            Archive
          </ActionButton>
        </>
      ) : (
        <ActionButton action={setDeskStatus.bind(null, desk.id, "active")} variant="secondary">
          <RotateCcw className="size-3.5" />
          Restore
        </ActionButton>
      )}
      <ActionButton
        action={deleteDesk.bind(null, desk.id)}
        variant="danger"
        confirm="Delete this desk and all of its briefs? This cannot be undone."
      >
        <Trash2 className="size-3.5" />
        Delete
      </ActionButton>
    </div>
  );
}
