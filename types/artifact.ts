export interface Artifact {
  id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
  order: number;
  hook: string;
  problem: string;
  systemDesign: string;
  architecture: string;
  tradeoffs: string;
  metrics: string;
  coverImage?: string;
}
