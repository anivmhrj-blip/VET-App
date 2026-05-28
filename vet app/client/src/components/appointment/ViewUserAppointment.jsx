import { useEffect, useState } from "react";
import { getUserAppointments, deleteAppointment } from "../../apis/vet/appointment";
import moment from "moment";
import { FaTrash } from "react-icons/fa";
import { useToast } from "../../context/toastProvider";

const ViewUserAppointment = () => {
  const [appointments, setAppointments] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = () => {
    getUserAppointments()
      .then((response) => {
        setAppointments(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const handleDeleteAppointment = async (appointmentId) => {
    try {
      await deleteAppointment(appointmentId);
      showToast("Appointment deleted successfully", "success");
      fetchAppointments(); // Refresh the appointments list
    } catch (error) {
      console.error(error);
      showToast("Failed to delete appointment", "error");
    }
  };

  return (
    <>
      <div className="overflow-x-auto bg-base-100 rounded-md">
        {appointments.length > 0 ? (
          <table className="table">
            {/* Table head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            {/* Table body */}
            <tbody>
              {appointments.map((appointment, index) => (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>Dr. {appointment.doctorInfo.firstName} {appointment.doctorInfo.lastName}</td>
                  <td>{moment(appointment.date).format("DD-MM-YYYY")}</td>
                  <td>{moment(appointment.time).format("HH:mm")}</td>
                  <td>{appointment.status}</td>
                  <td>
                    <button 
                      className="btn btn-error btn-sm"
                      onClick={() => handleDeleteAppointment(appointment._id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          // Display this div if there are no appointments
          <div className="text-center p-5">
            <h3 className="text-lg">No Appointments Found</h3>
          </div>
        )}
      </div>
    </>
  )
}

export default ViewUserAppointment