import {createSlice} from '@reduxjs/toolkit'

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cart")) || []
}

const cartSlice = createSlice({
  name:'cart',
  initialState,
  reducers:{
    addCart:(state,action)=>{
      const exist = state.cartItems.find((item)=>item.id === action.payload.id)
      if(exist){
        exist.qty += 1
      } else{
        state.cartItems.push({...action.payload,qty:1})
      }
  localStorage.setItem('cart' ,JSON.stringify(state.cartItems))
    }
  }
})

export const {
  addCart
} = cartSlice.actions

export default cartSlice.reducer