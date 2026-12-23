// This component handles nested dynamic routes.
// Example URL: /products/101/reviews/5

export default async function ProductReview({ params }) {
  // params contains both dynamic parameters from the URL.
  // await resolves the params Promise.
  // Destructuring extracts productId and reviewId.

  const { productId, reviewId } = await params;

  // Display both dynamic values on the webpage.
  return (
    <h1>
      Review {reviewId} for product {productId}
    </h1>
  );
}
