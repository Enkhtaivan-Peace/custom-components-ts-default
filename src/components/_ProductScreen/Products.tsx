import React from 'react'
import { useAppSelector, useAppDispatch } from '../../redux/hooks'
import { fetchProducts } from '../../redux/product/productActions'
import { selectProducts } from '../../redux/product/productSlice'
const Products = () => {
    const { products, } = useAppSelector(selectProducts)
    const dispatch = useAppDispatch()

    const getAllProducts = () => {
        console.log('end bnu')
        dispatch(fetchProducts())
    }
    console.log('productStore==', products)
    return (
        <div>
			ProductsScreen:
            <button onClick={getAllProducts}>дараад татаж ав</button>
            {products?.length > 0 &&
				products.map((product, idx) => (
				    <h4 key={idx}>{product?.title}</h4>
				))}
        </div>
    )
}

export default React.memo(Products)
