import { useEffect, useState } from "react";
import { Home } from "./screens/Home";
import { Room } from "./screens/Room";

function getRoomFromUrl(): string | null {
  return new URLSearchParams(location.search).get("room");
}

export function App() {
  const [room, setRoom] = useState<string | null>(getRoomFromUrl());

  useEffect(() => {
    const onPop = () => setRoom(getRoomFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigateToRoom = (code: string) => {
    const params = new URLSearchParams(location.search);
    params.set("room", code);
    history.pushState(null, "", `?${params.toString()}`);
    setRoom(code);
  };

  const goHome = () => {
    history.pushState(null, "", location.pathname);
    setRoom(null);
  };

  if (!room) {
    return <Home onJoin={navigateToRoom} />;
  }
  return <Room key={room} room={room} onLeave={goHome} />;
}
