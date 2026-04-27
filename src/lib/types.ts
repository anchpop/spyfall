export type Phase = "lobby" | "playing" | "ended";

export type PublicPlayer = {
  id: string;
  name: string;
  connected: boolean;
};

export type PackInfo = { name: string; count: number };

export type GameState = {
  phase: Phase;
  players: PublicPlayer[];
  you: {
    id: string;
    name: string;
    isSpy: boolean;
    location: string | null;
    role: string | null;
  } | null;
  revealed: {
    spyId: string;
    location: string;
    votes: Record<string, string>;
  } | null;
  startTime: number | null;
  duration: number;
  firstQuestionerId: string | null;
  pack: string;
  packs: Record<string, PackInfo>;
  allLocations: string[];
  myVote: string | null;
};
