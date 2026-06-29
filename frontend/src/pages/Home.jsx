import { useEffect, useState } from "react";
import API from "../api/api";

import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";

function Home() {

    const [products, setProducts] = useState([]);

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const res = await API.get("/products");
            console.log("Products:", res.data);

            setProducts(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <HeroBanner />

            <div className="container mt-5">

                <h2 className="mb-4">

                    Latest Products

                </h2>

                <div className="row">

                    {

                        products.map(product => (

                            <ProductCard

                                key={product.id}

                                product={product}

                            />

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default Home;