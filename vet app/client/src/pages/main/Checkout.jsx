import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock, FaCreditCard, FaTruck, FaShoppingCart, FaTrash } from "react-icons/fa";
import SideBar from "../../components/SideBar";
import { useCart } from "../../context/cartProvider";
import { useToast } from "../../context/toastProvider";

const Checkout = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { cartItems, getCartTotal, clearCart, removeFromCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    district: "",
    city: "",
    postalCode: "",
    province: ""
  });

  // Nepal provinces
  const provinces = [
    "Province 1",
    "Madhesh Province",
    "Bagmati Province",
    "Gandaki Province",
    "Lumbini Province",
    "Karnali Province",
    "Sudurpashchim Province"
  ];

  // Nepal districts (major ones)
  const districts = {
    "Province 1": ["Jhapa", "Morang", "Sunsari", "Ilam", "Panchthar", "Taplejung"],
    "Madhesh Province": ["Dhanusha", "Mahottari", "Sarlahi", "Siraha", "Saptari"],
    "Bagmati Province": ["Kathmandu", "Lalitpur", "Bhaktapur", "Nuwakot", "Dhading", "Kavrepalanchok"],
    "Gandaki Province": ["Pokhara", "Kaski", "Syangja", "Tanahu", "Lamjung"],
    "Lumbini Province": ["Rupandehi", "Nawalparasi", "Kapilvastu", "Palpa", "Gulmi"],
    "Karnali Province": ["Surkhet", "Jumla", "Kalikot", "Mugu", "Humla"],
    "Sudurpashchim Province": ["Kailali", "Kanchanpur", "Dadeldhura", "Baitadi", "Darchula"]
  };

  // Calculate costs
  const subtotal = getCartTotal();
  const shipping = 100.00; // Standard shipping cost
  const tax = subtotal * 0.13; // 13% tax
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Reset district when province changes
      ...(name === 'province' && { district: '' })
    }));
  };

  const handleRemoveItem = (item) => {
    removeFromCart(item);
    showToast("Item removed from cart", "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (cartItems.length === 0) {
      showToast("Your cart is empty!", "error");
      return;
    }

    // Validate postal code (Nepal postal codes are 5 digits)
    const postalCodeRegex = /^[0-9]{5}$/;
    if (!postalCodeRegex.test(formData.postalCode)) {
      showToast("Please enter a valid 5-digit postal code", "error");
      return;
    }

    // Validate phone number (Nepal phone numbers)
    const phoneRegex = /^(98|97|96|95|94|93|92|91)[0-9]{8}$/;
    if (!phoneRegex.test(formData.phone)) {
      showToast("Please enter a valid Nepal phone number", "error");
      return;
    }

    try {
      // Here you would typically make an API call to process the payment
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      clearCart();
      showToast("Payment successful! Thank you for your purchase.", "success");
      navigate("/");
    } catch (error) {
      showToast("Payment failed. Please try again.", "error");
    }
  };

  if (cartItems.length === 0) {
    return (
      <SideBar>
        <div className="container mx-auto py-8 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="mb-8">Please add items to your cart before proceeding to checkout.</p>
            <button 
              onClick={() => navigate("/shop")} 
              className="btn btn-primary"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </SideBar>
    );
  }

  return (
    <SideBar>
      <main className="container mx-auto py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-base-100 shadow-xl rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FaShoppingCart className="text-primary" /> Order Summary
              </h2>
              
              <div className="space-y-4">
                {cartItems.map(item => (
                  <div key={item._id} className="flex justify-between items-center py-2 border-b border-base-300">
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <img 
                          src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${item.image}`} 
                          alt={item.product_name} 
                          className="w-16 h-16 object-cover rounded"
                          onError={e => e.target.src = "/no_image_found.png"}
                        />
                        <div>
                          <h3 className="font-semibold">{item.product_name}</h3>
                          <p className="text-sm text-base-content/70">Quantity: {item.quantity}</p>
                          <p className="text-sm text-base-content/70">Nrs. {item.price} each</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-semibold">Nrs. {(item.price * item.quantity).toFixed(2)}</p>
                      <button 
                        onClick={() => handleRemoveItem(item)}
                        className="btn btn-ghost btn-sm text-error hover:bg-error hover:text-error-content"
                        title="Remove item"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Nrs. {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>Nrs. {shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (13%)</span>
                  <span>Nrs. {tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-4 border-t">
                  <span>Total</span>
                  <span>Nrs. {total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="space-y-6">
              {/* Shipping Information */}
              <div className="bg-base-100 shadow-xl rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <FaTruck className="text-primary" /> Delivery Information
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Delivery Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Full Name</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          required
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Email</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          required
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Phone Number</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          required
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Province</span>
                        </label>
                        <select
                          name="province"
                          value={formData.province}
                          onChange={handleInputChange}
                          className="select select-bordered"
                          required
                        >
                          <option value="">Select Province</option>
                          {provinces.map((province) => (
                            <option key={province} value={province}>
                              {province}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">District</span>
                        </label>
                        <select
                          name="district"
                          value={formData.district}
                          onChange={handleInputChange}
                          className="select select-bordered"
                          required
                          disabled={!formData.province}
                        >
                          <option value="">Select District</option>
                          {formData.province &&
                            districts[formData.province].map((district) => (
                              <option key={district} value={district}>
                                {district}
                              </option>
                            ))}
                        </select>
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Postal Code</span>
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          required
                          pattern="[0-9]{5}"
                          title="Please enter a valid 5-digit postal code"
                        />
                      </div>
                      <div className="form-control md:col-span-2">
                        <label className="label">
                          <span className="label-text">Delivery Address</span>
                        </label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="textarea textarea-bordered h-24"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div className="pt-6 border-t border-base-300">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <FaCreditCard className="text-primary" /> Payment Information
                    </h2>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Card Number</span>
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="input input-bordered"
                        placeholder="1234 5678 9012 3456"
                        maxLength="16"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">Expiry Date</span>
                        </label>
                        <input
                          type="month"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          required
                          min={new Date().toISOString().slice(0, 7)}
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text">CVV</span>
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          className="input input-bordered"
                          placeholder="123"
                          maxLength="3"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      className="btn btn-primary w-full flex items-center justify-center gap-2"
                    >
                      <FaLock /> Pay Nrs. {total.toFixed(2)}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </SideBar>
  );
};

export default Checkout; 