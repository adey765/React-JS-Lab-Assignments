
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";

import {
  fetchProducts,
  setCategory,
  setSearchTerm,
  setSortBy,
  selectFilteredProducts
} from "../features/products/productsSlice";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);

  const { loading, error, selectedCategory, searchTerm, sortBy } =
    useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at amazing prices.</p>
      </section>

      <div className="shop-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        />

        <select
          value={selectedCategory}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewellery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="default">Default Sorting</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      {loading && <h2 className="message">Loading products...</h2>}

      {error && <h2 className="error">{error}</h2>}

      {!loading && !error && (
        <div className="product-grid">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <h2>No products found.</h2>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
