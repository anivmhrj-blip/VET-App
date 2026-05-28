import { useEffect, useState } from "react";
import { getUsers } from "../../apis/auth/userApi";
import { useToast } from "../../context/toastProvider";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
      showToast("Error fetching users", "error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Users Management</h1>
      <div className="bg-base-100 shadow-xl rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Sn</th>
                <th>Name</th>
                <th>Role</th>
                <th>Doctor Status</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users && users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user._id} className="hover:bg-base-200">
                    <th>{index + 1}</th>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle w-12 h-12">
                            <img 
                              src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${user.pic}`} 
                              alt={user.name}
                              onError={(e) => e.target.src = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"} 
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{user.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${user.role === 'admin' ? 'badge-primary' : 'badge-ghost'}`}>
                        {user.role || 'user'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${user.isDoctor ? 'badge-success' : 'badge-ghost'}`}>
                        {user.isDoctor ? 'Doctor' : 'Not Doctor'}
                      </span>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-ghost btn-sm">View</button>
                        <button className="btn btn-error btn-sm">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersList;