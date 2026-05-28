import { FaUser, FaMapMarkerAlt, FaBox, FaShoppingCart, FaTimes } from "react-icons/fa";

const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) return null;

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-base-100 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-base-300 flex justify-between items-center sticky top-0 bg-base-100 z-10">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FaShoppingCart className="text-primary" /> Order Details
          </h2>
          <button
            onClick={onClose}
            className="btn btn-ghost btn-circle"
            title="Close"
          >
            <FaTimes />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Customer Information */}
          <div className="bg-base-200 p-4 rounded-lg">
            <h3 className="font-semibold flex items-center gap-2 mb-2">
              <FaUser className="text-primary" /> Customer Information
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="avatar">
                <div className="mask mask-squircle w-12 h-12">
                  <img 
                    src={order?.user?.pic ? `${import.meta.env.VITE_BACKEND_IMAGE_URL}/${order.user.pic}` : "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                    alt={order?.user?.name || 'User'}
                    onError={(e) => e.target.src = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                  />
                </div>
              </div>
              <div>
                <p className="font-bold">{order?.user?.name || 'Unknown User'}</p>
                <p className="text-sm opacity-70">{order?.user?.email || 'No email provided'}</p>
                <span className={`badge ${order?.user?.isDoctor ? 'badge-primary' : 'badge-ghost'}`}>
                  {order?.user?.isDoctor ? 'Doctor' : 'User'}
                </span>
              </div>
            </div>
            <p>Phone: {order?.user?.phone || 'No phone provided'}</p>
          </div>

          {/* Delivery Address */}
          <div className="bg-base-200 p-4 rounded-lg">
            <h3 className="font-semibold flex items-center gap-2 mb-2">
              <FaMapMarkerAlt className="text-primary" /> Delivery Address
            </h3>
            {order?.deliveryAddress ? (
              <>
                <p>{order.deliveryAddress.address || 'No address provided'}</p>
                <p>{order.deliveryAddress.district || 'N/A'}, {order.deliveryAddress.province || 'N/A'}</p>
                <p>Postal Code: {order.deliveryAddress.postalCode || 'N/A'}</p>
              </>
            ) : (
              <p className="text-error">No delivery address provided</p>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-base-200 p-4 rounded-lg">
            <h3 className="font-semibold flex items-center gap-2 mb-4">
              <FaBox className="text-primary" /> Order Items
            </h3>
            <div className="space-y-4">
              {order?.items?.length > 0 ? (
                order.items.map((item) => (
                  <div key={item?._id} className="flex items-start gap-3 p-3 bg-base-100 rounded-lg">
                    <img
                      src={item?.image ? `${import.meta.env.VITE_BACKEND_IMAGE_URL}/${item.image}` : "/no_image_found.png"}
                      alt={item?.product_name || 'Product'}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={e => e.target.src = "/no_image_found.png"}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-lg">{item?.product_name || 'Unknown Product'}</p>
                      <div className="grid grid-cols-2 gap-2 mt-1 text-sm">
                        <p>Quantity: <span className="font-semibold">{item?.quantity || 0}</span></p>
                        <p>Price: <span className="font-semibold">Nrs. {item?.price?.toFixed(2) || '0.00'}</span></p>
                        <p>Total: <span className="font-semibold">Nrs. {((item?.price || 0) * (item?.quantity || 0)).toFixed(2)}</span></p>
                        <p>Category: <span className="font-semibold">{item?.category || 'Uncategorized'}</span></p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-error">No items in this order</p>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-base-200 p-4 rounded-lg">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>Nrs. {order?.subtotal?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span>Nrs. {order?.deliveryCost?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>Nrs. {order?.tax?.toFixed(2) || '0.00'}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>Nrs. {order?.totalAmount?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Status */}
          <div className="bg-base-200 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Order Status</h3>
            <div className="flex items-center gap-2">
              <span className={`badge ${getStatusColor(order?.status)} badge-lg`}>
                {order?.status || 'unknown'}
              </span>
              <span className="text-sm text-base-content/70">
                Last updated: {order?.updatedAt ? new Date(order.updatedAt).toLocaleString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal; 