
import { memo } from "react";
import styles from "./styles.module.css"
import { Link } from "react-router-dom";
import type { TCategory } from "../../../type/category";
const {categoryContainer , categoryImg , categoryTitle , linkCategories} = styles;


function Category({title, img , prefix}:TCategory) {
  return (
    <Link className={linkCategories}  to={`products/${prefix}`}>
        <div className={categoryContainer}>
          <div className={categoryImg}>
              <img src={img} alt="" />
          </div>
          <h3 className={categoryTitle}>{title}</h3>
        </div>
    </Link>
    
  )
}

export default memo(Category)