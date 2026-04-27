import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { GameState } from "@/lib/types";
import type { SendMessage } from "@/lib/useGame";
import { Eye, EyeOff } from "lucide-react";

function fmtTime(ms: number) {
  if (ms < 0) ms = 0;
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function Playing({ state, send }: { state: GameState; send: SendMessage }) {
  const you = state.you!;
  const [now, setNow] = useState(Date.now());
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const remaining = (state.duration ?? 0) - (now - (state.startTime ?? now));
  const expired = remaining <= 0;
  const firstQ = state.players.find((p) => p.id === state.firstQuestionerId);

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-4">
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className={`text-4xl font-bold tabular-nums ${expired ? "text-destructive" : ""}`}>
                {fmtTime(remaining)}
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  if (confirm("End this round and reveal the spy?")) send({ type: "endRound" });
                }}
              >
                End Round
              </Button>
            </div>
          </CardContent>
        </Card>

        {hidden ? (
          <Card className="border-border bg-secondary/30">
            <CardContent className="py-10 flex flex-col items-center gap-3">
              <p className="text-muted-foreground text-sm">Your role is hidden</p>
              <Button variant="outline" onClick={() => setHidden(false)}>
                <Eye className="size-4" />
                Reveal
              </Button>
            </CardContent>
          </Card>
        ) : you.isSpy ? (
          <Card className="border-spy bg-destructive/10">
            <CardContent className="py-6 text-center space-y-2">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">You are</div>
              <div className="text-3xl font-bold text-spy">THE SPY</div>
              <div className="text-sm text-muted-foreground">Figure out the location without getting caught.</div>
              <Button variant="ghost" size="sm" onClick={() => setHidden(true)} className="mt-2">
                <EyeOff className="size-4" />
                Hide
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-primary bg-primary/10">
            <CardContent className="py-6 text-center space-y-2">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Location</div>
              <div className="text-3xl font-bold">{you.location}</div>
              <div className="text-sm text-muted-foreground">
                Your role: <span className="font-semibold text-foreground">{you.role}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setHidden(true)} className="mt-2">
                <EyeOff className="size-4" />
                Hide
              </Button>
            </CardContent>
          </Card>
        )}

        {firstQ && (
          <p className="text-center text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{firstQ.name}</span> asks the first question.
          </p>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vote for the Spy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {state.players
                .filter((p) => p.id !== you.id)
                .map((p) => (
                  <Button
                    key={p.id}
                    variant={state.myVote === p.id ? "default" : "outline"}
                    onClick={() => send({ type: "vote", targetId: p.id })}
                  >
                    {p.name}
                  </Button>
                ))}
            </div>
            {state.myVote && (
              <p className="text-center text-xs text-muted-foreground">
                ✓ Vote submitted. Waiting for others.
              </p>
            )}
          </CardContent>
        </Card>

        {you.isSpy && (
          <details className="rounded-xl border bg-card p-4">
            <summary className="cursor-pointer font-semibold text-sm">Possible locations (spy reference)</summary>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {state.allLocations.map((l) => (
                <Badge key={l} variant="secondary">{l}</Badge>
              ))}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
