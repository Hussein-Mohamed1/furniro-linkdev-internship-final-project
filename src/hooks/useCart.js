import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addToCart, deleteCartItem, getCartItems, checkoutCart, updateCartItem } from "@/api/cartApi";

export function useCart() {
  return useQuery({
    queryKey: ["cart"],
    queryFn: getCartItems,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ productId, quantity }) => addToCart(productId, quantity),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (cartItemId) => deleteCartItem(cartItemId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cartItemId, quantity }) =>
      updateCartItem(cartItemId, quantity),

    onMutate: async ({ cartItemId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData(["cart"]);

      queryClient.setQueryData(["cart"], (oldCart = []) =>
        oldCart.map((item) =>
          Number(item.id) === Number(cartItemId)
            ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
            : item,
        ),
      );

      return { previousCart };
    },

    onSuccess: (updatedItem, { cartItemId, quantity }) => {
      const targetQty = updatedItem?.quantity || Math.max(1, Number(quantity) || 1);
      queryClient.setQueryData(["cart"], (oldCart = []) =>
        oldCart.map((item) =>
          Number(item.id) === Number(cartItemId)
            ? { ...item, quantity: targetQty }
            : item,
        ),
      );
    },
  });
}

export function useCheckoutCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => checkoutCart(),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });
    },
  });
}
