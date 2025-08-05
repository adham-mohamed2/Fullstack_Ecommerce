import { createSlice } from "@reduxjs/toolkit";
import actGetCategoryThunk from "../../action/get/actCategoryThunk";
import type { TCategory } from "../../../type/category";
import type { TLoading } from "../../../type/shared";


interface ICategoriesState {
    records: TCategory[],
    loading: TLoading,
    error:string | null,
}

const initialState : ICategoriesState = {
    records:[],
    loading:"idle",
    error:null,
}

const getAllCategorySlice = createSlice({
    name:"categories",
    initialState:initialState ,
    reducers:{},
    extraReducers:(builder =>{
        builder.addCase(actGetCategoryThunk.pending , (state)=>{
            state.loading = "pending";
            state.error = null;
        })
        builder.addCase(actGetCategoryThunk.fulfilled , (state , action)=>{
            state.loading = "succeeded";
            state.records = action.payload;
        })
        builder.addCase(actGetCategoryThunk.rejected , (state , action)=>{
            state.loading = "failed";
            if( action.payload &&  typeof action.payload === "string"){
                state.error = action.payload;
            }
            
        })
    })
})

export {actGetCategoryThunk};
export default getAllCategorySlice.reducer;