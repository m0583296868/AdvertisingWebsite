import { createSlice } from "@reduxjs/toolkit"

const initVal = {
    WBlou:"rgb(41, 98, 114)"
}

const ColorSlice = createSlice({
    name: "color",
    initialState:initVal,
    reducers: {
        getWBlue: (state, action) => {
         state.WBlou }
    }
})
export const {getWBlue} = ColorSlice.actions
export default ColorSlice.reducer