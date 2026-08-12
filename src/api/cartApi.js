const API_URL = "http://localhost:3001/api/cart";

export async function getCartItems() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Failed to fetch cart: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to fetch cart: ${error}`);
  }
}

export async function addToCart(productId, quantity = 1) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });
    if (!res.ok) throw new Error(`Failed to add to cart: ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to add to cart: ${error}`);
  }
}

export async function deleteCartItem(cartItemId) {
  try {
    const res = await fetch(`${API_URL}/${cartItemId}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error(`Failed to delete cart item: ${res.status}`);
    const json = await res.json();
    return json;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to delete cart item ${cartItemId}: ${error}`);
  }
}

export async function updateCartItem(cartItemId, quantity) {
  const res = await fetch(`${API_URL}/${cartItemId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) throw new Error("Failed to update quantity");
  return (await res.json()).data;
}

export async function checkoutCart() {
  try {
    const res = await fetch(`${API_URL}/checkout`, {
      method: "POST",
    });
    if (!res.ok) throw new Error(`Failed to checkout cart: ${res.status}`);
    const json = await res.json();
    return json;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to checkout cart: ${error}`);
  }
}
