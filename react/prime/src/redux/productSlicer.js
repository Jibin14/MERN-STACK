import {createSlice} from '@reduxjs/toolkit'

const productSlice = createSlice({
    name:'productSlicer',
    initialState:{
        product:JSON.parse(localStorage.getItem("product"))|| [],
        cartItems: JSON.parse(localStorage.getItem("cartItems"))|| [],
        loading:false,
        error:null
    },
    reducers:{
        addProduct:(state,action) => {
            state.product.push(action.payload)
        },
         updateProduct:(state,action)=>{
            
            const productIndex = state.products.findIndex((pr) => pr.id === action.payload.id);
            
            if(productIndex !== -1){
                state.products[productIndex] = action.payload;
                localStorage.setItem('products',JSON.stringify(state.products));

            }
        },
        deleteProduct:(state,action)=>{
            
            const productIndex = state.products.findIndex((pr) => pr.id === action.payload);
            
            if(productIndex !== -1){
                state.products.splice(productIndex,1);
                localStorage.setItem('products',JSON.stringify(state.products));

            }
        },
        addCartItems:(state,action) => {
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload.id);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
            }
            else{
                state.cartItems.push({...action.payload,quantity:1})
            }



            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
        },
        cartItemIncrement:(state,action) => {
            const itemindex = state.cartItems.findIndex((it)=> it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
            }
            else{
                state.cartItems.push({...action.payload,quantity:1})
            }
            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
        },
        cartItemDecrement:(state,action) => {
            const itemindex = state.cartItems.findIndex((it)=> it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity--;
            }
            else{
                state.cartItems.push({...action.payload,quantity:1})
            }
            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
        },
        cartItemRemove:(state,action) => {
            const itemindex = state.cartItems.findIndex((it)=> it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems.splice(itemindex,1);
            }
            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
        },



    }
});
export const {addProduct,addCartItems,cartItemIncrement,cartItemDecrement,cartItemRemove,updateProduct,deleteProduct} = productSlice.actions;
export default productSlice.reducer;
