import { IResProduct } from './productVo'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { fetchProducts } from './productActions'

interface IProductState {
	products: Array<IResProduct>
	product: IResProduct | {}
	status: 'idle' | 'loading' | 'failed'
}
const initialProductState: IProductState = {
    products: [],
    product: {},
    status: 'idle',
}

const productSlice = createSlice({
    name: 'products',
    initialState: initialProductState,
    reducers: {
        setProducts (state, action: PayloadAction<IResProduct[]>) {
            state.products = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state, action) => {
                console.log('pending')
                state.status = 'loading'
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'idle'
                state.products = action.payload
            })
            .addCase(fetchProducts.rejected, (state) => {
                state.status = 'failed'
            })
    },
})

export const selectProducts = (state: RootState) => state.productStore

export const { setProducts, } = productSlice.actions
export default productSlice.reducer
