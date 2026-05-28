import { Link } from "react-router-dom"
import { FaFilter, FaTags, FaMoneyBillWave } from "react-icons/fa"

// eslint-disable-next-line react/prop-types
const ProductSideBar = ({ children, categories, onCategorySelect, onPriceChange, priceFilter }) => {
  const handlePriceChange = (key, value) => {
    onPriceChange({ ...priceFilter, [key]: value });
  };

  return (
    <>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="sidebar bg-base-100 w-72 space-y-6 py-7 px-4 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out border-r border-base-300">
          {/* Sidebar content */}
          <div className="flex items-center gap-2">
            <FaFilter className="text-primary text-xl" />
            <Link className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Filters
            </Link>
          </div>
          <hr className="border-base-300" />
          
          {/* Category filter */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FaTags className="text-primary" />
              <p className="text-lg font-semibold">Categories</p>
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => onCategorySelect('all')}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-base-200 transition-colors duration-200"
              >
                All Categories
              </button>
              {categories.map(category => (
                <button
                  key={category._id}
                  onClick={() => onCategorySelect(category._id)}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-base-200 transition-colors duration-200"
                >
                  {category.category_name}
                </button>
              ))}
            </div>
          </div>

          {/* Price filter */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FaMoneyBillWave className="text-primary" />
              <h4 className="text-lg font-semibold">Price Range</h4>
            </div>
            <div className="space-y-4 px-2">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Minimum Price</span>
                </label>
                <input
                  type="number"
                  placeholder="Min Price"
                  value={priceFilter.min || ""}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Maximum Price</span>
                </label>
                <input
                  type="number"
                  placeholder="Max Price"
                  value={priceFilter.max || ""}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="main flex-1">
          <div className="py-4 px-4">
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductSideBar