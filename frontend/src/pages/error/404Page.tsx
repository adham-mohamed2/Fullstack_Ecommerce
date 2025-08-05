import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { isRouteErrorResponse , useRouteError } from "react-router-dom";

  const  ErrorPage404 = () => {
  const error = useRouteError();
  let errorStatus : number;
  let errorStatusText : string;

  if(isRouteErrorResponse(error)){
    errorStatus = error.status;
    errorStatusText = error.statusText;
  }else{
    errorStatus = 404;
    errorStatusText = "page not found";
  }
  return (
    <Container className="notFound">
        <h1 className="numbererror">{errorStatus}</h1>
        <p className="errortitle">{errorStatusText}</p>
        <Link className="backlink" to="/" replace={true}>Back To Home</Link>
    </Container>
  )
}

export default ErrorPage404;