
import { Container } from 'react-bootstrap'
import styles from "./styles.module.css"
import { Header } from '../../componants/common/Header/Header';
import Footer from '../../componants/common/Footer/Footer';
import { Outlet } from 'react-router-dom';
const {container , wrapper} = styles;
function MainLayout() {
  return (
    <Container className={container}>
      {/* navbar */}
        <Header/>
      <div className={wrapper}>
        <Outlet/>
      </div>

      {/* footer */}
      <Footer/>
    </Container>
  )
}

export default MainLayout