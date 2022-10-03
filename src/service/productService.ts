import Api from './Api'
import { IResProduct } from '../redux/product/productVo'
export default {
    async getAllProducts () {
        const response = await Api().get('products')
        return response.data as IResProduct
    },
}
