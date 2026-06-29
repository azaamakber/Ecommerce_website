import { Link } from "react-router-dom";

function CategoryCard({ image, title, id }) {
  return (
    <div className="col-md-3 mb-4">

      <Link to={`/category/${id}`}>

        <div className="card shadow h-100">

          <img
            src={image}
            className="card-img-top"
            alt={title}
            style={{ height: "200px", objectFit: "cover" }}
          />

          <div className="card-body text-center">

            <h5>{title}</h5>

          </div>

        </div>

      </Link>

    </div>
  );
}

export default CategoryCard;