import { useQuery } from "@tanstack/react-query";
import { searchExercisesByName } from "../api/exercises";

export const useExercises = (searchTerm: string) => {
  return useQuery({
    queryKey: ["exercises", searchTerm],
    queryFn: () => searchExercisesByName(searchTerm),
    enabled: !!searchTerm, 
  });
};
