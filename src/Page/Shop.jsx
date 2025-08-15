import React, { useEffect, useState } from 'react';
import Header from '../Component/Header.jsx';
import Footer from '../Component/Footer.jsx';
import Search from '../Component/Search.jsx';
import Card from '../Component/Cards.jsx';
import axios from 'axios';

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('http://localhost:8080/product/productGetAll')
      .then((res) => {
        setProducts(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Header />
      <Search />

      {/* Breadcrumb Section */}
      <section
        className="breadcrumb-section set-bg"
        style={{ backgroundImage: `url('/img/breadcrumb.jpg')` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb__text">
                <h2>Shop</h2>
                <div className="breadcrumb__option">
                  <span>Home</span>
                  <span>Shop</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards Section */}
      <section className="py-10 px-4 md:px-8 bg-[#f9f9f9]">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {loading ? (
              <p className="col-span-full text-center text-gray-500 text-lg">
                Loading products...
              </p>
            ) : products.length > 0 ? (
              products.map((product) => (
                <Card
                  key={product._id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                  description="Best quality product"
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 text-lg">
                No products found.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Shop;
