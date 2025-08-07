import React, { useCallback, useEffect, useState } from 'react'

export function ProductList() {

    const [products, setProducts] = useState([]);
    const [url, setUrl] = useState("http://localhost:8000/products")
    //const count = 0;


    const fetchProducts = useCallback(async () => {

        const response = await fetch(url);
        const data = await response.json();

        setProducts(data);
    }, [url])

    useEffect(() => {

        fetchProducts();

    }, [fetchProducts]);

    return (
        <>
            <button onClick={() => setUrl("http://localhost:8000/products")} className="sortStock">All Products</button>
            <button onClick={() => setUrl("http://localhost:8000/products?in_stock=true")} className="sortStock">In Stock Only</button>
            <h2>Product List</h2>
            {
                products.map((product) => (
                    <div>
                        <p>{product.name}</p>
                        <p>{product.price}</p>
                    </div>
                ))
            }
        </>
    )
}
