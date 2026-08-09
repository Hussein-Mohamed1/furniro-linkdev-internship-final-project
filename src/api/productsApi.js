const API_URL = "http://localhost:3001/api/products";

export async function getProducts(category) {
  const url = category ? `${API_URL}?category=${category}` : API_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);

  const json = await res.json();
  return json.data;
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch product ${id}: ${res.status}`);

  const json = await res.json();
  return json.data;
}
