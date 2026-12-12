export type FeatureExtractionPipeline = (
  text: string,
  options?: { pooling?: "mean" | "cls"; normalize?: boolean }
) => Promise<{ data: Float32Array | number[] }>;

export type HierarchicalNSW = {
  initIndex: (maxElements: number, efConstruction?: number, M?: number) => void;
  addPoint: (point: number[] | Float32Array, label: number) => void;
  searchKnn: (point: number[] | Float32Array, k: number) => { neighbors: number[]; distances: number[] };
};

export type TransformersEnv = { localModelPath: string };
