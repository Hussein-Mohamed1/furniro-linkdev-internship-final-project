import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";

export function useProducts(category) {
  return useQuery({
    queryKey: category ? ["products", category] : ["products"],
    queryFn: () => getProducts(category),
  });
}
