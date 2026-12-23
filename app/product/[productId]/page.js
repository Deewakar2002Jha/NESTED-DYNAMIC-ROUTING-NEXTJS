// Dynamic route: app/products/[productId]/page.js

// params is provided automatically by Next.js.
// It contains the dynamic values from the URL.

export default async function ProductDetails({ params }) {
  // Wait for params to resolve and extract the productId.
  // Example: If the URL is /products/101, productId will be "101".
  const productId = (await params).productId;

  // Display the productId dynamically on the webpage.
  return <h1>Details about product {productId}</h1>;
}
