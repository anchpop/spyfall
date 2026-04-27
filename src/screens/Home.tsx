import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

async function fetchRoomCode(): Promise<string> {
  try {
    const res = await fetch("/api/random-room");
    const data = await res.json();
    return data.room as string;
  } catch {
    return Math.random().toString(36).slice(2, 7).toUpperCase();
  }
}

export function Home({ onJoin }: { onJoin: (code: string) => void }) {
  const [code, setCode] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    setCreating(true);
    onJoin(await fetchRoomCode());
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (trimmed) onJoin(trimmed);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Spyfall</CardTitle>
          <CardDescription>A real-time party game of bluffing and deduction.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button size="lg" className="w-full" onClick={handleCreate} disabled={creating}>
            {creating && <Loader2 className="size-4 animate-spin" />}
            {creating ? "Creating…" : "Create Room"}
          </Button>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            <span>or</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <form onSubmit={handleJoin} className="space-y-2">
            <Input
              placeholder="Enter room code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              maxLength={12}
              autoCapitalize="characters"
              autoComplete="off"
              className="uppercase"
            />
            <Button type="submit" variant="secondary" size="lg" className="w-full" disabled={!code.trim()}>
              Join Room
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
