const STRAPI_URL = import.meta.env.VITE_API_URL || "http://localhost:1337";

export function getImageUrl(source) {
  if (!source) {
    return "/img/theCollection.png"; 
  }

  let urlString = "";

  if (typeof source === 'string') {
    urlString = source;
  } else if (Array.isArray(source) && source.length > 0) {
    urlString = source[0]?.url;
  } else if (typeof source === 'object' && source !== null) {
    urlString = source.url;
  }

  if (typeof urlString !== 'string' || !urlString) {
    return "/img/theCollection.png";
  }

  if (urlString.startsWith("http")) {
    return urlString;
  }

  return `${STRAPI_URL}${urlString}`;
}