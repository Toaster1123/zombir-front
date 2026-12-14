import {
  IResourceConfig,
  TNodeType,
} from "../../../../shared/types/objects/resource.types";

export const RESOURCE_CONFIGS: Record<TNodeType, IResourceConfig> = {
  tree: {
    radius: 24,
    health: 100,
    color: 0x228b22,
    drop: {
      type: "wood",
      amount: 5,
    },
  },

  rock: {
    radius: 20,
    health: 150,
    color: 0x808080,
    drop: {
      type: "stone",
      amount: 3,
    },
  },
};
