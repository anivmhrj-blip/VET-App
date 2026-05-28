import { Link } from "react-router-dom"

const AdminNotFoundPage = () => {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-700">404</h1>
        <p className="text-2xl mt-4">Admin page not found.</p>
        <p className="mb-8">You can go back to the admin dashboard.</p>
        <Link to="/admin/dashboard">
          <button className="btn btn-primary">Back to Admin Dashboard</button>
        </Link>
      </div>
    </div>
  )
}

export default AdminNotFoundPage