import { Link } from "react-router-dom";
import { useCart } from "../../context/cartProvider";
import { useState } from "react";
import { FaShoppingCart, FaSearch, FaTag } from "react-icons/fa";

// eslint-disable-next-line react/prop-types
const ProductCard = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useCart();

  // Function to check if the product is new (added within the last two weeks)
  const isNew = (createdAt) => {
    const today = new Date();
    const productDate = new Date(createdAt);
    const twoWeeksAgo = new Date(today.setDate(today.getDate() - 14));
    return productDate > twoWeeksAgo;
  };

  // eslint-disable-next-line react/prop-types
  const filteredProducts = products.filter(product =>
    product.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex justify-center p-4">
        <div className="relative w-full max-w-xl">
          <input
            type="text"
            className="input input-bordered input-primary w-full pl-10"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
        </div>
      </div>
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
        {filteredProducts.map((product) => (
          <div 
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" 
            key={product._id}
          >
            <figure className="relative h-64 overflow-hidden group">
              <img 
                src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${product.image}`} 
                alt={product.product_name} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                onError={e => e.target.src = "/no_image_found.png"} 
              />
              {isNew(product.createdAt) && (
                <div className="absolute top-2 right-2 badge badge-secondary">NEW</div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link to={`/shop/${product._id}`} className="btn btn-primary btn-circle">
                  <FaSearch className="text-xl" />
                </Link>
              </div>
            </figure>
            <div className="card-body">
              <div className="flex items-center justify-between">
                <h2 className="card-title text-lg font-bold">{product.product_name}</h2>
                <div className="badge badge-primary gap-1">
                  <FaTag className="text-xs" />
                  {product.category.category_name}
                </div>
              </div>
              <p className="text-lg font-semibold text-primary">Nrs. {product.price}</p>
              <p className="text-sm text-base-content/70 line-clamp-2">{product.description}</p>
              <div className="card-actions justify-end mt-4">
                <button 
                  className="btn btn-primary gap-2" 
                  onClick={() => addToCart(product)}
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </>
  );
};

export default ProductCard;
