import React from "react";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { fetchProducts } from "../../redux/product/_asyncActions";
import { selectProducts } from "../../redux/product/productSlice";
import Button from "components/ui/button/Button";
const Products = () => {
  const { products } = useAppSelector(selectProducts);
  const dispatch = useAppDispatch();

  const getAllProducts = () => {
    console.log("end bnu");
    dispatch(fetchProducts());
  };
  console.log("productStore==", products);
  return (
    <div>
      ProductsScreen:
      <button onClick={getAllProducts}>дараад татаж ав</button>
      <Button text="fetch data" primary sm />
      {products?.length > 0 &&
        products.map((product, idx) => <h4 key={idx}>{product?.title}</h4>)}
    </div>
  );
};

export default React.memo(Products);
