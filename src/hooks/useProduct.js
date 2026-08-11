import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProductById, addProductReview } from "../api/productsApi";

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
}

export function useAddProductReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reviewData }) => addProductReview(id, reviewData),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["product", variables.id],
      });
    },
  });
}
