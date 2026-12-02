import products from "~/data/products.json";

export interface CartItem {
  id: number;
  product_id: number;
  variant_id: number;
  quantity: number;
}

// In-memory cart database untuk keperluan demo
export const demoCart: CartItem[] = [
  {
    id: 1,
    product_id: 1,
    variant_id: 101,
    quantity: 1,
  },
  {
    id: 2,
    product_id: 5,
    variant_id: 502,
    quantity: 2,
  }
];

let cartIdCounter = 3;

export const getCartDetails = () => {
  return demoCart.map((item) => {
    const product = products.find((p) => p.id === item.product_id);
    const variant = product?.variant.find((v) => v.id === item.variant_id);

    return {
      id: item.id,
      quantity: item.quantity,
      price: (variant?.price || 0) * item.quantity,
      product: {
        id: product?.id,
        name: product?.name,
        slug: product?.slug,
        product_images: product?.product_images,
        category: product?.category,
        star: product?.star,
        sold: product?.sold,
      },
      variant: {
        id: variant?.id,
        variant: variant?.variant,
        price: variant?.price,
        stock: variant?.stock,
      },
    };
  });
};

export const addToCart = (product_id: number, variant_id: number, quantity: number) => {
  const existing = demoCart.find(
    (item) => item.product_id === product_id && item.variant_id === variant_id
  );

  if (existing) {
    existing.quantity += quantity;
    return existing;
  }

  const newItem: CartItem = {
    id: cartIdCounter++,
    product_id,
    variant_id,
    quantity,
  };
  demoCart.push(newItem);
  return newItem;
};

export const updateCartQuantity = (id: number, quantity: number) => {
  const item = demoCart.find((item) => item.id === id);
  if (item) {
    item.quantity = quantity;
  }
  return item;
};

export const deleteCartItem = (id: number) => {
  const index = demoCart.findIndex((item) => item.id === id);
  if (index !== -1) {
    demoCart.splice(index, 1);
    return true;
  }
  return false;
};
