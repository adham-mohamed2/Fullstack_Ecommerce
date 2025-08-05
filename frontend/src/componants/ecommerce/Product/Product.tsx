
import { Button } from 'react-bootstrap'
import styles from "./styles.module.css"
import type { TProduct } from '../../../type/product';
import { memo } from 'react';

const { productContainer, productImg, productTitle, productPrice } = styles;

function Product({ title, img, price }: TProduct) {
  return (
    <div className={productContainer}>
      <div className={productImg}>
        <img src={img} alt="" />
      </div>
      <h1 className={productTitle}>{title}</h1>
      <span className={productPrice}>{price}</span>
      <Button variant='info' style={{ color: "#fff" }}>Add to Card</Button>
    </div>
  )
}

export default memo(Product)