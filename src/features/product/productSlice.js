import { createSlice } from "@reduxjs/toolkit"
import {products} from '../../data/products'

const productSlice = createSlice({
  name:'product',
  initialState:{
    products,
    search:"",
    sorting:""
  },
  reducers:{
    setSearch:(state,action) => {
      state.search = action.payload
    },
    setSort:(state,action) => {
      state.search = action.payload
    }
  }
})

export const {setSearch, setSort} = productSlice.actions

export default productSlice.reducer