import { apiCLient } from "../lib/api-client";

export const getProductsCategory = async () => {
  const response = await apiCLient.get("/product-sections");
  return response.data;
};
