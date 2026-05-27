import type { Exercise } from "../types/workout.types";

const API_KEY = import.meta.env.VITE_RAPID_API_KEY;
const BASE_URL = 'https://edb-with-videos-and-images-by-ascendapi.p.rapidapi.com/api/v1';

const headers = {
  'x-rapidapi-key': API_KEY,
  'x-rapidapi-host': 'edb-with-videos-and-images-by-ascendapi.p.rapidapi.com'
};

export const searchExercisesByName = async (name: string): Promise<Exercise[]> => {
  if (!name) return [];
  const response = await fetch(`${BASE_URL}/exercises/search?search=${encodeURIComponent(name)}`, { headers });
  if (!response.ok) {
    throw new Error("Failed to search exercises");
  }
  const json = await response.json();
  
  return (json.data || []).map((item: any) => ({
    id: item.exerciseId,
    name: item.name,
    target: item.target || '',
    equipment: item.equipment || '',
    bodyPart: item.bodyPart || '',
    gifUrl: item.imageUrl,
    videoUrl: item.videoUrl,
    instructions: item.instructions || []
  }));
};

export const fetchExerciseById = async (id: string): Promise<Exercise> => {
  const response = await fetch(`${BASE_URL}/exercises/${id}`, { headers });
  if (!response.ok) {
    throw new Error("Failed to fetch exercise details");
  }
  const json = await response.json();
  const item = json.data;

  return {
    id: item.exerciseId,
    name: item.name,
    target: item.target || '',
    equipment: item.equipment || '',
    bodyPart: item.bodyPart || '',
    gifUrl: item.imageUrl,
    videoUrl: item.videoUrl,
    instructions: item.instructions || []
  };
};
