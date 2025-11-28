export interface ImageRecord {
  id: string;
  url: string;
  title: string;
  description?: string;
  createdAt: number;
}

export type ImageItem = ImageRecord;