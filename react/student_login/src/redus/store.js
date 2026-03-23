import {configureStore} from "@reduxjs/toolkit";
import userSlicer from "./userSlicer";

const store = configureStore({
    reducer: {
        userState: userSlicer,
    }
});
export default store;