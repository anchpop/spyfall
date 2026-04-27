import { useEffect, useRef, useState } from "react";
import PartySocket from "partysocket";
import { getOrCreateClientId } from "./identity";
import type { GameState } from "./types";

export type SendMessage = (msg: any) => void;
export type ConnectionStatus = "connecting" | "open" | "reconnecting";

export function useGame(room: string, name: string) {
  const [state, setState] = useState<GameState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const socketRef = useRef<PartySocket | null>(null);

  useEffect(() => {
    const socket = new PartySocket({
      host: location.host,
      party: "spyfall-server",
      room,
      id: getOrCreateClientId(),
      query: { name },
    });
    socketRef.current = socket;

    const onMessage = (e: MessageEvent) => {
      const msg = JSON.parse(e.data);
      if (msg.type === "state") {
        setState(msg.data as GameState);
        setError(null);
      } else if (msg.type === "error") {
        setError(msg.message);
      }
    };
    const onOpen = () => setStatus("open");
    const onClose = (e: CloseEvent) => {
      if (e.code === 1000 && e.reason) {
        setError(e.reason);
      } else {
        setStatus("reconnecting");
      }
    };

    socket.addEventListener("message", onMessage);
    socket.addEventListener("open", onOpen);
    socket.addEventListener("close", onClose);

    return () => {
      socket.removeEventListener("message", onMessage);
      socket.removeEventListener("open", onOpen);
      socket.removeEventListener("close", onClose);
      socket.close();
      socketRef.current = null;
    };
  }, [room, name]);

  const send: SendMessage = (msg) => {
    socketRef.current?.send(JSON.stringify(msg));
  };

  return { state, error, status, send };
}
