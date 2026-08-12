const API_URL = "http://localhost:3001/api/cart";

export async function getCartItems() { //import it in shoppingcart
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Failed to fetch cart: ${res.status}`);

  const json = await res.json();
  return json.data;
}

export async function addToCart(productId, quantity = 1) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });

  if (!res.ok) throw new Error(`Failed to add to cart: ${res.status}`);

  const json = await res.json();
  return json.data;
}

export async function deleteCartItem(cartItemId) {
  const res = await fetch(`${API_URL}/${cartItemId}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error(`Failed to delete cart item: ${res.status}`);

  const json = await res.json();
  return json.data;
}
