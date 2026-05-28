import { useState, useEffect } from "react";
import axios from "axios";
import { useToast } from "../../context/toastProvider";
import { FaEye, FaCheck, FaTimes, FaTruck, FaBox, FaUser, FaMapMarkerAlt, FaShoppingCart, FaFilter, FaUserMd } from "react-icons/fa";
import OrderDetailsModal from "../../components/orders/OrderDetailsModal";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'doctors', 'users'
  const { showToast } = useToast();

  const fetchOrders = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfo")).token}`,
        },
      };
      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/orders`, config);
      setOrders(data);
      setLoading(false);
    } catch (error) {
      showToast("Error fetching orders", "error");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfo")).token}`,
        },
      };
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/orders/${orderId}`,
        { status: newStatus },
        config
      );
      showToast("Order status updated successfully", "success");
      fetchOrders();
    } catch (error) {
      showToast("Error updating order status", "error");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "badge-warning";
      case "processing":
        return "badge-info";
      case "delivered":
        return "badge-success";
      case "cancelled":
        return "badge-error";
      default:
        return "badge-ghost";
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    if (filter === 'doctors') return order?.user?.isDoctor;
    if (filter === 'users') return !order?.user?.isDoctor;
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Orders Management</h1>

      {/* Filter Controls */}
      <div className="mb-6 flex gap-4 items-center">
        <div className="flex items-center gap-2">
          <FaFilter className="text-primary" />
          <span className="font-semibold">Filter by:</span>
        </div>
        <div className="join">
          <button 
            className={`join-item btn ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={`join-item btn ${filter === 'doctors' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter('doctors')}
          >
            <FaUserMd className="mr-2" /> Doctor Orders
          </button>
          <button 
            className={`join-item btn ${filter === 'users' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter('users')}
          >
            <FaUser className="mr-2" /> User Orders
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Orders List */}
        <div className="lg:col-span-2">
          <div className="bg-base-100 shadow-xl rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order?._id} className="hover:bg-base-200">
                      <td className="font-mono">{order?._id?.slice(-6) || 'N/A'}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar">
                            <div className="mask mask-squircle w-8 h-8">
                              <img 
                                src={order?.user?.pic ? `${import.meta.env.VITE_BACKEND_IMAGE_URL}/${order.user.pic}` : "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                                alt={order?.user?.name || 'User'}
                                onError={(e) => e.target.src = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                              />
                            </div>
                          </div>
                          <span>{order?.user?.name || 'Unknown User'}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${order?.user?.isDoctor ? 'badge-primary' : 'badge-ghost'}`}>
                          {order?.user?.isDoctor ? 'Doctor' : 'User'}
                        </span>
                      </td>
                      <td>{order?.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</td>
                      <td>Nrs. {order?.totalAmount?.toFixed(2) || '0.00'}</td>
                      <td>
                        <span className={`badge ${getStatusColor(order?.status)}`}>
                          {order?.status || 'unknown'}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="btn btn-ghost btn-sm"
                            title="View Details"
                          >
                            <FaEye />
                          </button>
                          {order?.status === "pending" && (
                            <>
                              <button
                                onClick={() => handleStatusUpdate(order._id, "processing")}
                                className="btn btn-info btn-sm"
                                title="Process Order"
                              >
                                <FaTruck />
                              </button>
                              <button
                                onClick={() => handleStatusUpdate(order._id, "cancelled")}
                                className="btn btn-error btn-sm"
                                title="Cancel Order"
                              >
                                <FaTimes />
                              </button>
                            </>
                          )}
                          {order?.status === "processing" && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, "delivered")}
                              className="btn btn-success btn-sm"
                              title="Mark as Delivered"
                            >
                              <FaCheck />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="lg:col-span-1">
          {selectedOrder ? (
            <div className="bg-base-100 shadow-xl rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaShoppingCart className="text-primary" /> Order Details
              </h2>
              <div className="space-y-6">
                {/* Customer Information */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold flex items-center gap-2 mb-2">
                    <FaUser className="text-primary" /> Customer Information
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="avatar">
                      <div className="mask mask-squircle w-12 h-12">
                        <img 
                          src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${selectedOrder.user.pic}`} 
                          alt={selectedOrder.user.name}
                          onError={(e) => e.target.src = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                        />
                      </div>
                    </div>
                    <div>
                      <p className="font-bold">{selectedOrder.user.name}</p>
                      <p className="text-sm opacity-70">{selectedOrder.user.email}</p>
                      <span className={`badge ${selectedOrder.user.isDoctor ? 'badge-primary' : 'badge-ghost'}`}>
                        {selectedOrder.user.isDoctor ? 'Doctor' : 'User'}
                      </span>
                    </div>
                  </div>
                  <p>Phone: {selectedOrder.user.phone}</p>
                </div>

                {/* Delivery Address */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold flex items-center gap-2 mb-2">
                    <FaMapMarkerAlt className="text-primary" /> Delivery Address
                  </h3>
                  <p>{selectedOrder.deliveryAddress.address}</p>
                  <p>{selectedOrder.deliveryAddress.district}, {selectedOrder.deliveryAddress.province}</p>
                  <p>Postal Code: {selectedOrder.deliveryAddress.postalCode}</p>
                </div>

                {/* Order Items */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold flex items-center gap-2 mb-4">
                    <FaBox className="text-primary" /> Order Items
                  </h3>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item) => (
                      <div key={item._id} className="flex items-start gap-3 p-3 bg-base-100 rounded-lg">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${item.image}`}
                          alt={item.product_name}
                          className="w-16 h-16 object-cover rounded-lg"
                          onError={e => e.target.src = "/no_image_found.png"}
                        />
                        <div className="flex-1">
                          <p className="font-medium text-lg">{item.product_name}</p>
                          <div className="grid grid-cols-2 gap-2 mt-1 text-sm">
                            <p>Quantity: <span className="font-semibold">{item.quantity}</span></p>
                            <p>Price: <span className="font-semibold">Nrs. {item.price}</span></p>
                            <p>Total: <span className="font-semibold">Nrs. {(item.price * item.quantity).toFixed(2)}</span></p>
                            <p>Category: <span className="font-semibold">{item.category}</span></p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>Nrs. {selectedOrder.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery:</span>
                      <span>Nrs. {selectedOrder.deliveryCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax:</span>
                      <span>Nrs. {selectedOrder.tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-bold">
                        <span>Total:</span>
                        <span>Nrs. {selectedOrder.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Status */}
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Order Status</h3>
                  <div className="flex items-center gap-2">
                    <span className={`badge ${getStatusColor(selectedOrder.status)} badge-lg`}>
                      {selectedOrder.status}
                    </span>
                    <span className="text-sm text-base-content/70">
                      Last updated: {new Date(selectedOrder.updatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-base-100 shadow-xl rounded-lg p-6 text-center">
              <p className="text-base-content/70">Select an order to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal 
        order={selectedOrder} 
        onClose={() => setSelectedOrder(null)} 
      />
    </div>
  );
};

export default Orders; 