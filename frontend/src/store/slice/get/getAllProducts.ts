import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../../../type/shared";
import actGetProductThunk from "../../action/get/actProductsThunk";
import type { TProduct } from "../../../type/product";

interface IProductState {
    records:TProduct[],
    loading:TLoading,
    error:string | null,
}
const initialState : IProductState  = {
    records:[],
    loading:"idle",
    error:null,
}

const getAllProductsSlice = createSlice({
    name:"getAllProducts",
    initialState:initialState,
    reducers:{
        productCleanUp:(state)=>{
            state.records = [];
        }
    },
    extraReducers:(builder=>{
        builder.addCase(actGetProductThunk.pending , (state)=>{
            state.loading = "pending";
            state.error=null;
        })
        builder.addCase(actGetProductThunk.fulfilled , (state , action)=>{
            state.loading ="succeeded";
            state.records= action.payload;
        })
        builder.addCase(actGetProductThunk.rejected , (state , action)=>{
            state.loading ="failed";
            if(action.payload && typeof action.payload === "string"){
                state.error=action.payload;
            }
        })
    })
})

export const  {productCleanUp} = getAllProductsSlice.actions;
export {actGetProductThunk};
export default getAllProductsSlice.reducer