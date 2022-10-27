import { createAsyncThunk } from '@reduxjs/toolkit'
import ProductService from '../../service/productService'
import { IResProduct } from './productVo'

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async () => {
        const response = await ProductService.getAllProducts()
        return response.data as IResProduct[]
    }
)
