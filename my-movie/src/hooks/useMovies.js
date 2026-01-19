import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";

export const useMovies = () => useQuery({
  queryKey: ["movies"],
  queryFn: async () => {
    const res = await api.get("/movies");
    return res.data.data;
  }
});

export const useMovieDetails = (id) => useQuery({
  queryKey: ["movie", id],
  queryFn: async () => {
    const res = await api.get(`/movies/${id}`);
    return res.data.data;
  }
});

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, isFavorite }) => {
      const res = await api.put(`/movies/${id}/favorite`, { isFavorite });
      return res.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["movies"]);
    }
  });
};
