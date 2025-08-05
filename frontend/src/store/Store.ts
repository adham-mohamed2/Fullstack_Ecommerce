import { configureStore } from "@reduxjs/toolkit";

//import all slice here
import getAllCategorySlice from "./slice/get/getAllCategory"
import getAllProductSlice from "./slice/get/getAllProducts"

export const Store = configureStore({
    reducer:{
        allCategoryReducer : getAllCategorySlice,
        allProductsReducer : getAllProductSlice
    }
})

export type RootState = ReturnType<typeof Store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof Store.dispatch