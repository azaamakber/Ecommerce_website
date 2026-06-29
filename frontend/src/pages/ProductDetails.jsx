import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {

    const { id } = useParams();

    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);

    useEffect(() => {

        fetchProduct();

    }, [id]);

    const fetchProduct = async () => {

        try {

            const res = await API.get(`/products/${id}`);

            setProduct(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!product) {

        return (

            <div className="container mt-5 text-center">

                <h3>Loading...</h3>

            </div>

        );

    }

    return (

        <div className="container mt-5">

            <div className="row">

                <div className="col-md-6">

                    <img
                        src={
                            product.image
                                ? `http://localhost:5000/uploads/${product.image}`
                                : "https://via.placeholder.com/500x400?text=No+Image"
                        }
                        alt={product.name}
                        className="img-fluid rounded shadow"
                    />

                </div>

                <div className="col-md-6">

                    <h2>{product.name}</h2>

                    <p className="text-muted">

                        Category: {product.category}

                    </p>

                    <h3 className="text-success">

                        Rs. {product.price}

                    </h3>

                    <p>

                        {product.description}

                    </p>

                    <p>

                        <strong>Stock:</strong> {product.stock}

                    </p>

                    <button
                        className="btn btn-success"
                        onClick={() => addToCart(product)}
                    >
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ProductDetails;