import { createSlice } from "@reduxjs/toolkit";
import students from "./user";

const userSlicer = createSlice({
    name: "userSlicer",
    initialState: {
        users: JSON.parse(localStorage.getItem('users')) || students,
        user: JSON.parse(localStorage.getItem('user')) || {},
        isAuthenticated: JSON.parse(localStorage.getItem('isAuthenticated')) || false
    },
    reducers: {
        userLoginData: (state, action) => {
            state.user = action.payload;  // ✅ fixed
            state.isAuthenticated = true;

            localStorage.setItem('user', JSON.stringify(state.user));
            localStorage.setItem('isAuthenticated', JSON.stringify(state.isAuthenticated));
        },

        userLogoutData: (state) => {
            state.user = null;
            state.isAuthenticated = false;

            localStorage.removeItem('user');
            localStorage.removeItem('isAuthenticated');
        }
    }
});

export const { userLoginData, userLogoutData } = userSlicer.actions;
export default userSlicer.reducer;