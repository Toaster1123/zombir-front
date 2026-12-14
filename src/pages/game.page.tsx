import { useEffect, useRef, type FC } from "react";
import { bootstrapClient } from "../features/game/infra/bootstrap-client";

export const GamePage: FC = () => {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const { game } = bootstrapClient(containerRef.current);
      gameRef.current = game;
    }

    return () => {
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100vw", height: "100vh" }} />;
};
