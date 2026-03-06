import { useDispatch } from 'react-redux';

export default function ProductCard({ products }) {
  const dispatch = useDispatch();
  return (
    <div className="border p-3 rounded shadow">
      <img
        src={products.image}
        alt={products.title}
        className="w-full h-40 object-cover"
      />
      <h3 className="font-bold">{products.title}</h3>
      <p> Rs {products.price} </p>
      <button
        onClick={() => dispatch(addCart(products))}
        className="bg-blue-600 text-white px-3 py-1 mt-2 rounded"
      >
        Add Cart
      </button>
    </div>
  );
}
