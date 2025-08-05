import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TCategory } from "../../../type/category";

// create asyncThunk to get all categories
type TResponse = TCategory[]
const actGetCategoryThunk = createAsyncThunk("categories/actGetCategoryThunk" , async(_ , thunkAPI)=>{
    const {rejectWithValue} = thunkAPI;
    try{
        const response = await axios.get<TResponse>("http://localhost:505/categories");
        return response.data
    }catch(error){
        if(axios.isAxiosError(error)){
            return rejectWithValue(error.response?.data.message || error.message)
        }else{
            return rejectWithValue("Un expected error" + error)
        }
        
    }
})

export default actGetCategoryThunk;