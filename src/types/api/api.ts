import type images from 'src/assets/images/places/images';

type ImageKey = keyof typeof images;

export default interface Place {
  id: string;
  name: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  description: string;
  imageUrl: ImageKey;
  interestingFact?: string;
  funFact?: string;
}
