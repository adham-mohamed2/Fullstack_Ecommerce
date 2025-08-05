import { Col, Container  , Row} from "react-bootstrap"
import Product from "../componants/ecommerce/Product/Product"
import { useAppDispatch , useAppSelector } from "../store/hooKStore"
import {actGetProductThunk, productCleanUp} from "../store/slice/get/getAllProducts";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

const Products = () => {
  const dispatch = useAppDispatch();
  const {error , loading , records} = useAppSelector((state)=>state.allProductsReducer);
  const {prefix} = useParams();
  const ProductList =  records.length > 0 ? records.map(record=>(
          <Col key={record.id} xs={6} md={3} className="d-flex justify-content-center mb-5 mt-2">
            <Product {...record}/>
        </Col>
        )) : "There are no products"
  

  useEffect(()=>{
    dispatch(actGetProductThunk(prefix as string))
    return()=>{
      dispatch(productCleanUp())
    }
  } , [dispatch , prefix ])
  return (
    <Container>
      <Row>
        {ProductList}
      </Row>
    </Container>
  )
}

export default Products