import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { GameState } from "@/lib/types";
import type { SendMessage } from "@/lib/useGame";
import { RotateCcw } from "lucide-react";

export function Ended({ state, send }: { state: GameState; send: SendMessage }) {
  const r = state.revealed!;
  const spy = state.players.find((p) => p.id === r.spyId);
  const tally: Record<string, number> = {};
  for (const target of Object.values(r.votes)) tally[target] = (tally[target] || 0) + 1;
  const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const top = sorted[0];
  const second = sorted[1];
  const spyCaught = !!(top && top[0] === r.spyId && (!second || top[1] > second[1]));

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Round Over</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">The location was</div>
                <div className="text-2xl font-bold">{r.location}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">The spy was</div>
                <div className="text-2xl font-bold text-spy">{spy?.name ?? "Unknown"}</div>
              </div>
            </div>

            <div className="space-y-2">
              {sorted.length > 0 ? (
                <>
                  <div className="text-sm font-semibold">Vote results</div>
                  <ul className="space-y-1">
                    {sorted.map(([id, count]) => {
                      const p = state.players.find((x) => x.id === id);
                      return (
                        <li key={id} className="flex justify-between rounded-md border bg-secondary/30 px-3 py-2 text-sm">
                          <span>{p?.name ?? "?"}</span>
                          <Badge variant="secondary">{count} vote{count === 1 ? "" : "s"}</Badge>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <div className="text-sm text-muted-foreground text-center">No votes were cast.</div>
              )}
              <div
                className={`rounded-md py-2 text-center text-sm font-semibold ${
                  spyCaught ? "bg-win/15 text-win" : "bg-destructive/15 text-destructive"
                }`}
              >
                {spyCaught ? "Non-spies win — the spy was caught!" : "The spy wins — they evaded detection!"}
              </div>
            </div>

            <Button size="lg" className="w-full" onClick={() => send({ type: "newRound" })}>
              <RotateCcw className="size-4" />
              New Round
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
