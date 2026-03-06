import { useSelector } from "react-redux";
import ProductCard from '../components/product/ProductCard';

export default function Home(){
const products = useSelector((state)=> state.product.products)
console.log(products,"products")
  return (
  <>
  <div className="grid grid-cols-3 gap-4 p-4">
    <h5>{products.map(products  => (
      <ProductCard key={products.id} products={products} />
    ))} </h5>
</div>
  </>
  )
}