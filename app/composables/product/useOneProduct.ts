import { useQuery } from "@tanstack/vue-query";
// import type { AxiosError } from "axios";
import { staticProductDetails } from "~/data/staticProducts";
// import type { ErrorResponse } from "~/types/error";
import type { ProductDetailType } from "~/types/product";

export const useOneProducts = (slug: Ref<string>) => {
  // const { $api } = useNuxtApp();
  return useQuery<ProductDetailType, Error>({
    queryKey: ["products-detail", slug],
    queryFn: async () => {
      const product = staticProductDetails[slug.value];
      if (!product) {
        throw new Error("Produk tidak ditemukan");
      }
      return product;
    },
    // queryFn: async () => {
    //   try {
    //     const res = await $api.get(`product/${slug.value}`);
    //     return res.data.data as ProductDetailType;
    //   } catch (err) {
    //     const error = err as AxiosError<ErrorResponse>;
    //     throw new Error(
    //       error.response?.data.message || "Gagal mendapatkan produk",
    //     );
    //   }
    // },
  });
};
