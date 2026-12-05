export type LocationType = 'tree' | 'durst';

export interface Location {
  id: number;
  type: LocationType;
  location: string;
  count: number;
  contributor: string;
  date: string;
  coordinates: {
    x: number;
    y: number;
  };
}