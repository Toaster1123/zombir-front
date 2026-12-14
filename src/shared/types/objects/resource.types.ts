export type TResourceType = "wood" | "stone";
export type TNodeType = "tree" | "rock";
export interface IResourceConfig {
  radius: number;
  health: number;
  color: number;
  drop: {
    type: TResourceType;
    amount: number;
  };
}
