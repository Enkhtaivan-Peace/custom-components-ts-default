import { useAppSelector } from '../hooks'
import { selectProducts } from './productSlice'
export const useProducts = () => {
    const { products, } = useAppSelector(selectProducts)
    return { products, }
}
