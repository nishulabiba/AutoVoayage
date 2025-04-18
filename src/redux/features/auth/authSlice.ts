import { createSlice } from "@reduxjs/toolkit";

type TAuthSlice ={
    user: null| object;
    token: null| string;
}

const initialState: TAuthSlice = {
    user: null,
    token: null

}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action)=>{
            const {user, token}= action.payload;
            state.user= user;
            state.token=token;
        },
        logout: (state)=>{
            state.user= null;
            state.token= null;
        }
    }
})
export const {setUser, logout} = authSlice.actions;

export const authReducer = authSlice.reducer;