import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TProduct } from "../../../type/product";

type TResponse = TProduct[];
const actGetProductThunk = createAsyncThunk("getAllProducts/actGetProductThunk" , async(prefix:string,thunkAPI)=>{
    const {rejectWithValue} = thunkAPI;
    try{
            const response = await axios.get<TResponse>(`http://localhost:505/products?cat_prefix=${prefix}`);
            return response.data
    }catch(error){
        if(axios.isAxiosError(error)){
            return rejectWithValue(error.response?.data.message || error.message);
        }else{
            return rejectWithValue("Un expected error" + error)
        }
    }
})

export default actGetProductThunk;