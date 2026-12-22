
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { selectProductById } from "../features/products/productsSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  if (!product) {
    return (
      <div className="message">
        <h2>Product not found or still loading.</h2>
        <Link to="/">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <p className="category">{product.category}</p>
        <h1>{product.title}</h1>
        <h2>${product.price.toFixed(2)}</h2>

        <p>{product.description}</p>

        <p>
          ⭐ {product.rating?.rate || "N/A"} (
          {product.rating?.count || 0} reviews)
        </p>

        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>

        <br />
        <br />

        <Link to="/">← Back to Shop</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
