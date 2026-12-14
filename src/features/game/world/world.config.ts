import { TNodeType } from "../../../shared/types/objects/resource.types";

export interface ResourceSpawnConfig {
  type: TNodeType;
  count: number;
}
const gridSize = 48;
export const WORLD_CONFIG = {
  width: gridSize * 24,
  height: gridSize * 24,

  gridSize,

  playerSpawn: {
    x: gridSize * 12,
    y: gridSize * 12,
  },

  resources: [
    {
      count: 12,
      type: "rock",
    },
    {
      count: 7,
      type: "tree",
    },
  ] satisfies ResourceSpawnConfig[],
};
