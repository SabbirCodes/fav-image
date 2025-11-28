import type { ImageRecord } from '../types';

const STORAGE_KEY = 'favimage_library';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const initDatabase = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};

export const getImages = async (): Promise<ImageRecord[]> => {
  await delay(300);
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addImage = async (image: ImageRecord): Promise<void> => {
  await delay(300);
  const current = await getImages();
  const updated = [image, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteImage = async (id: string): Promise<void> => {
  await delay(300);
  const current = await getImages();
  const updated = current.filter(img => img.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};