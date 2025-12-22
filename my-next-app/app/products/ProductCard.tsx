import LikeButton from "./likeButton";
import { Product } from "./page";

export default function ProductCard({product}:{product: Product}){

     return (
    <div style={{ border: "1px solid #ddd", padding: "16px", borderRadius: 8 }}>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>

      {/* Client component inside server component */}
      <LikeButton productId={product.id} />
    </div>
  );
}