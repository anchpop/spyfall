import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { setStoredName } from "@/lib/identity";
import type { GameState } from "@/lib/types";
import type { SendMessage } from "@/lib/useGame";
import { ChevronLeft, Copy, Check, Play, Pencil } from "lucide-react";
import { useRef } from "react";

export function Lobby({
  state,
  room,
  send,
  onLeave,
}: {
  state: GameState;
  room: string;
  send: SendMessage;
  onLeave: () => void;
}) {
  const canStart = state.players.length >= 3;
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    await navigator.clipboard.writeText(location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onLeave}>
            <ChevronLeft className="size-4" />
            Leave
          </Button>
          <Badge variant="outline" className="font-mono text-sm">{room}</Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lobby</CardTitle>
            <CardDescription>
              {state.players.length} player{state.players.length === 1 ? "" : "s"} • need at least 3
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {state.players.map((p) => (
                <PlayerRow
                  key={p.id}
                  player={p}
                  isYou={p.id === state.you?.id}
                  onRename={(name) => {
                    setStoredName(name);
                    send({ type: "rename", name });
                  }}
                />
              ))}
            </ul>

            <div>
              <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Locations Pack</div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(state.packs).map(([key, info]) => {
                  const selected = state.pack === key;
                  return (
                    <button
                      key={key}
                      onClick={() => send({ type: "setPack", pack: key })}
                      className={`text-left rounded-md border p-3 transition-colors cursor-pointer ${
                        selected
                          ? "border-primary bg-primary/10"
                          : "border-border bg-secondary/30 hover:bg-secondary/60"
                      }`}
                    >
                      <div className="font-medium">{info.name}</div>
                      <div className="text-xs text-muted-foreground">{info.count} locations</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={!canStart}
              onClick={() => send({ type: "start" })}
            >
              <Play className="size-4" />
              {canStart ? "Start Round" : "Need 3+ players"}
            </Button>

            <Button variant="outline" className="w-full" onClick={copyLink}>
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? "Copied!" : "Copy invite link"}
            </Button>
          </CardContent>
        </Card>

        <details className="rounded-xl border bg-card p-4">
          <summary className="cursor-pointer font-semibold">How to play</summary>
          <div className="text-sm text-muted-foreground space-y-2 mt-3">
            <p>One player is secretly the Spy. Everyone else gets the same Location and a unique Role at that location.</p>
            <p>Players take turns asking each other questions to figure out who the Spy is — without revealing the location.</p>
            <p>The Spy wins if the round ends without being voted out. Non-spies win if they vote out the Spy.</p>
          </div>
        </details>
      </div>
    </div>
  );
}

function PlayerRow({
  player,
  isYou,
  onRename,
}: {
  player: { id: string; name: string; connected: boolean };
  isYou: boolean;
  onRename: (name: string) => void;
}) {
  const [value, setValue] = useState(player.name);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!isYou) {
    return (
      <li className={`flex items-center gap-3 rounded-md border p-3 ${player.connected ? "" : "opacity-40"}`}>
        <span className={`size-2 rounded-full ${player.connected ? "bg-win" : "bg-muted-foreground"}`} />
        <span className="flex-1">{player.name}</span>
      </li>
    );
  }

  const commit = () => {
    const next = value.trim();
    if (!next || next === player.name) {
      setValue(player.name);
      return;
    }
    onRename(next);
  };

  return (
    <li className="group flex items-center gap-2 rounded-md border border-primary/40 bg-primary/5 p-2 pr-3 focus-within:border-primary focus-within:bg-primary/10 transition-colors">
      <span className="size-2 rounded-full bg-win ml-1 shrink-0" />
      <div className="relative flex-1">
        <Input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onFocus={(e) => e.target.select()}
          onKeyDown={(e) => {
            if (e.key === "Enter") (e.target as HTMLInputElement).blur();
            if (e.key === "Escape") {
              setValue(player.name);
              (e.target as HTMLInputElement).blur();
            }
          }}
          maxLength={30}
          aria-label="Edit your display name"
          className="h-8 border border-dashed border-transparent group-hover:border-border focus-visible:border-primary focus-visible:border-solid bg-transparent shadow-none px-2 pr-8 focus-visible:ring-0"
        />
        <Pencil className="size-3.5 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 group-hover:opacity-100 group-focus-within:opacity-0 transition-opacity" />
      </div>
      <Badge variant="outline" className="text-xs shrink-0">you</Badge>
    </li>
  );
}
