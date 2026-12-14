import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="PageNotFound">
      <h1>Page Not Found</h1>
      <p>
        You seem to have gotten lost return <Link to="/">home</Link>
      </p>
    </div>
  );
}

export default PageNotFound;