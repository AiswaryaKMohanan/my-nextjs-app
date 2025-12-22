import ProductCard from "./ProductCard";


export interface Product {
    id: string;
    name: string;
    price: number;
}
 
  
async function getProducts() {
  return [
    { id: "1", name: "MacBook Pro", price: 1999 },
    { id: "2", name: "iPhone 15", price: 1199 },
    { id: "3", name: "AirPods Pro", price: 249 },
  ];
}

export default async function ProductsPage() {
      const products = await getProducts();

      return <div>
        <h1>Products Listing</h1>
        <div style={{ display: "grid", gap: 20 }}>
            {products.map((product)=>
                (<div key={product.id}>
                      <ProductCard product={product} />

        </div>))}
        </div>
        
      </div>

}