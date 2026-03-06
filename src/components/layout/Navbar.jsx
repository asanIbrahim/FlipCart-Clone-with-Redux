import { Link } from 'react-router-dom';
import{useDispatch, useSelector} from "react-redux"
import { setSearch } from '../../features/product/productSlice';

export default function Navbar() {
const dispatch = useDispatch()
const cartItems = useSelector((state)=>state.cart.cartItems)
const totalItems = cartItems.reduce((acc,cur)=> acc + cur.qty,0)
  return (
    <div className="bg-blue-600 p-3 flex justify-around items-center text-white">
      <Link to="/" className="font-bold text-xl italic">
        Flipkart
      </Link>
      <input
        type="text"
        placeholder="Search Products...."
        onChange={(e)=>dispatch(setSearch(e.target.value))}
        className="w-1/3 px-3 py-1 text-black rounded"
      />
       <Link to="/cart">Cart ({totalItems})</Link>
    </div>
  );
}
