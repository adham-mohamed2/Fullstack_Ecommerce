

import Logo from "../../../assets/svg/cart.svg?react"
import styles from "./styles.module.css"

const {basketContainer , basketQuantity}  = styles;
export const HeaderBasket = () => {
  return (
    <div className={basketContainer}>
        <Logo title="basket icon" />
        <span className={basketQuantity}>0</span>
    </div>
  )
}
