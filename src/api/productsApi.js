const API_URL = "http://localhost:3001/api/products";

export async function getProducts(category) {
  try {
    const url = category ? `${API_URL}?category=${category}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to fetch products: ${error}`);
  }
}

export async function getProductById(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok)
      throw new Error(`Failed to fetch product ${id}: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to fetch product ${id}: ${error}`);
  }
}

export async function addProductReview(id, reviewData) {
  try {
    const res = await fetch(`${API_URL}/${id}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reviewData),
    });
    if (!res.ok) throw new Error(`Failed to add review: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.log(error);
    throw new Error(`Failed to add review: ${error}`);
  }
}
