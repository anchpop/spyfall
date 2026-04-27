import { useState } from "react";
import { useGame } from "@/lib/useGame";
import { getOrCreateName } from "@/lib/identity";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, WifiOff } from "lucide-react";
import { Lobby } from "./Lobby";
import { Playing } from "./Playing";
import { Ended } from "./Ended";

export function Room({ room, onLeave }: { room: string; onLeave: () => void }) {
  const [name] = useState(getOrCreateName);
  const { state, error, status, send } = useGame(room, name);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="py-6 space-y-4 text-center">
            <h2 className="text-xl font-semibold">Cannot join</h2>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={onLeave} className="w-full">Back to home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
          <span>{status === "reconnecting" ? "Reconnecting…" : "Connecting…"}</span>
        </div>
      </div>
    );
  }

  const banner = status === "reconnecting" && (
    <div className="fixed top-0 left-0 right-0 z-50 bg-destructive text-destructive-foreground text-center text-xs py-1.5 flex items-center justify-center gap-2">
      <WifiOff className="size-3.5" />
      Reconnecting to server…
    </div>
  );

  return (
    <>
      {banner}
      {state.phase === "lobby" && <Lobby state={state} room={room} send={send} onLeave={onLeave} />}
      {state.phase === "playing" && <Playing state={state} send={send} />}
      {state.phase === "ended" && <Ended state={state} send={send} />}
    </>
  );
}
