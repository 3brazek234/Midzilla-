import { useQuery } from "@tanstack/react-query";
import { getProductsCategory } from "../services/getProductsCategory";

export const useProdectCategory = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products-category"],
    queryFn: () => getProductsCategory(),
  });

  // Convert data.data to array for mapping
  const categories = data && data.data ? Object.values(data.data) : [];

  return { categories, isLoading, error };
};
