const STRAPI_URL = import.meta.env.VITE_API_URL || "http://localhost:1337";

export async function fetchApi(endpoint) {
  try {
    const response = await fetch(`${STRAPI_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Strapi Fetch Error:", error);
    throw error; 
  }
}


//?populate=* product + related to it data
export async function getProducts() {
  return fetchApi("/api/products?populate=*");
}

export async function getProductById(id) {
  return fetchApi(`/api/products/${id}?populate=*`);
}

// export async function getCategories() {
//   return fetchApi("/api/categories?populate=*");
// }