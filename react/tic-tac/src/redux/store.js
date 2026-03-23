import {configureStore} from '@reduxjs/toolkit'
import productReducer from './productSlicer';
import userReducer from './userSlicer'
const store = configureStore({
    reducer:{
        productState:productReducer,
        userState:userReducer
    }
});
export default store;