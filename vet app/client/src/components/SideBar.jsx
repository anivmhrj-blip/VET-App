import { RiHome5Line } from "react-icons/ri";
import { MdOutlineShoppingCart, MdOutlineBookmarkAdd } from "react-icons/md";
import { FiMessageCircle, FiUser } from "react-icons/fi";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaCreditCard, FaPaw } from "react-icons/fa";
import { Link } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const SideBar = ({ children }) => {

  return (
    <>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="sidebar bg-base-200 w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out border-r-2 border-r-black/10">
          {/* Sidebar content */}
          <div>
            <Link to="/" className="px-4 flex items-center space-x-2">
              <FaPaw className="text-3xl text-primary" />
              <span className="text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Pawsitive
              </span>
            </Link>
          </div>
          <hr className="border-black/35" />
          <nav className="space-y-2">
            <Link to="/" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <RiHome5Line className="text-xl" />
              <span>Home</span>
            </Link>
            <Link to="/shop" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <MdOutlineShoppingCart className="text-xl" />
              <span>Shop</span>
            </Link>
            <Link to="/community" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <IoShareSocialOutline className="text-xl" />
              <span>Community</span>
            </Link>
            <Link to="/appointments" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <MdOutlineBookmarkAdd className="text-xl" />
              <span>Appointments</span>
            </Link>
            <Link to="/messages" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <FiMessageCircle className="text-xl" />
              <span>Message</span>
            </Link>
            <Link to="/checkout" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <FaCreditCard className="text-xl" />
              <span>Checkout</span>
            </Link>
            <Link to="/profile" className="flex items-center space-x-2 px-4 py-2 hover:bg-base-300 rounded-lg">
              <FiUser className="text-xl" />
              <span>Profile</span>
            </Link>
          </nav>
        </div>
        {/* Main content */}
        <div className="flex-1">
          {children}
        </div>
      </div>
    </>
  )
}

export default SideBar