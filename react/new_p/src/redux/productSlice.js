import {createSlice} from '@reduxjs/toolkit'

const productSlice = createSlice({
    name:'productSlicer',
    initialState:{
        products:JSON.parse(localStorage.getItem('products')) || [],
        cartItems:JSON.parse(localStorage.getItem('cartItems')) || [],
        loading:false,
        error:null
    },
    reducers:{
        addProduct:(state,action)=>{
            state.products.push(action.payload);
            localStorage.setItem("products",JSON.stringify(state.products));
        },
        setpoduct:(state,action)=>{
            state.products=action.payload;
            localStorage.setItem('products',JSON.stringify(state.products))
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
        addCartItems:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload.id);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
            }
            else{
                state.cartItems.push({...action.payload,quantity:1})
            }
             localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
        },
        cartItemIncrement:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
                localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
            }

        },
        cartItemDecrement:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity--;
                localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
            }

        },
        removeCartItems:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems.splice(itemindex,1);
                localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
            }

        }

    }
});

export const {addProduct,addCartItems,cartItemIncrement,cartItemDecrement,removeCartItems,updateProduct,deleteProduct,setpoduct} = productSlice.actions;
export default productSlice.reducer;