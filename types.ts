export interface IdentificationResult {
  name: string;
  scientificName: string;
  category: string;
  description: string;
  keyFeatures: string[];
  funFacts: string[];
  dangerLevel?: string; // e.g., for plants/animals: Safe, Toxic, etc.
  similarItems: string[]; // Names of similar items for the gallery
}

export interface AppState {
  view: 'home' | 'camera' | 'processing' | 'result' | 'error';
  imageSrc: string | null;
  result: IdentificationResult | null;
  error: string | null;
}

export enum AppActionType {
  START_CAMERA = 'START_CAMERA',
  IMAGE_CAPTURED = 'IMAGE_CAPTURED',
  RESET = 'RESET',
  START_PROCESSING = 'START_PROCESSING',
  PROCESSING_SUCCESS = 'PROCESSING_SUCCESS',
  PROCESSING_FAILURE = 'PROCESSING_FAILURE',
}

export interface AppAction {
  type: AppActionType;
  payload?: any;
}