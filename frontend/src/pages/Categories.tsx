import { Col, Container, Row } from "react-bootstrap"
import Category from "../componants/ecommerce/Category/Category"
import { useAppDispatch, useAppSelector } from "../store/hooKStore"
import { useEffect } from "react";
import { actGetCategoryThunk } from "../store/slice/get/getAllCategory"
import SkeletonLonding from "../componants/feedback/skeleton/CategorySkeleton";

const Categories = () => {

  const dispatch = useAppDispatch();
  const { loading, records } = useAppSelector((state) => state.allCategoryReducer);

  let CategoryList;
  if (loading === "idle" || loading === "pending") {
    CategoryList = Array.from({ length: 5 }).map((_, index) => (
      <Col key={index} xs={6} md={3} className="d-flex justify-content-center  mb-5 mt-2">
        <SkeletonLonding count={1} width={150} height={150} />
      </Col>
    ))
  } else if (records.length > 0) {
    CategoryList = records.map((record) => (
      <Col key={record.id} xs={6} md={3} className="d-flex justify-content-center mb-5 mt-2">
        <Category {...record} />
      </Col>
    ))
  } else {
    CategoryList = <p>There are no categories</p>
  }


  useEffect(() => {
    if (!records.length) {
      dispatch(actGetCategoryThunk())
    }
  }, [dispatch, records])
  return (
    <Container>
      <Row>
        {CategoryList}
      </Row>
    </Container>
  )
}

export default Categories