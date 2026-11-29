export interface Drama {
  id: number;
  title: string;
  episodes: number;
  description: string;
  quote: string;
}

export interface DramaInput {
  title: string;
  episodes: number;
  description: string;
  quote: string;
}
