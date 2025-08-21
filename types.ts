
export interface Slide {
  title: string;
  points: string[];
}

export interface Competitor {
  name: string;
  description: string;
}

export interface RevenueModel {
  name: string;
  description: string;
}

export interface PitchData {
  tagline: string;
  elevatorPitch: string;
  valueProposition: string;
  slideDeck: Slide[];
  competitors: Competitor[];
  revenueModels: RevenueModel[];
}
