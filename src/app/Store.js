import {configureStore} from '@reduxjs/toolkit'
import productReducer from '../features/productList/productSlice'
import homeReducer from '../features/home/homeSlice'
import searchReducer from '../features/navigation/searchSlice'
import aboutReducer from '../features/about/aboutSlice'
import contactReducer from '../features/contact/contactSlice'
import productDetailsReducer from '../features/productDetails/productDetailsSlice'
import cartReducer from '../features/cart/cartSlice'
import loginReducer from '../features/login/loginSlice'
export default configureStore({
    reducer:{
        product : productReducer,
        home : homeReducer,
        search : searchReducer,
        about : aboutReducer,
        contact : contactReducer,
        productDetails : productDetailsReducer,
        cart : cartReducer,
        login : loginReducer
      
    },
})