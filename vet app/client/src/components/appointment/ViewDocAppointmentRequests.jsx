import { useEffect, useState } from 'react'
import { appointmentSatus, getDocAppoiments } from '../../apis/vet/appointment'
import moment from 'moment'
import { FaUser, FaCalendarAlt, FaClock, FaCheckCircle, FaTimesCircle, FaHourglassHalf } from 'react-icons/fa'

const statusColors = {
  pending: 'badge-warning',
  approved: 'badge-success',
  rejected: 'badge-error',
};

const statusIcons = {
  pending: <FaHourglassHalf className="text-yellow-500" />,
  approved: <FaCheckCircle className="text-green-500" />,
  rejected: <FaTimesCircle className="text-red-500" />,
};

const ViewDocAppointmentRequests = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = () => {
    getDocAppoiments()
      .then((response) => {
        setAppointments(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  const acceptAppointment = (appointment, status) => {
    appointmentSatus(appointment, status)
      .then(() => {
        fetchAppointments()
      })
      .catch((err) => {
        console.error(err);
      });
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-2">
      {appointments.length === 0 && (
        <div className="col-span-full text-center text-base-content/70">No appointments found.</div>
      )}
      {appointments.map((appointment, index) => (
        <div key={index} className="bg-base-100 shadow-xl rounded-xl p-5 flex flex-col gap-3 border border-base-200 hover:shadow-2xl transition-all">
          <div className="flex items-center gap-3 mb-2">
            <FaUser className="text-primary text-xl" />
            <span className="font-semibold text-lg">{appointment.userInfo.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <FaCalendarAlt className="text-secondary" />
            <span>{moment(appointment.date).format("DD MMM YYYY")}</span>
            <FaClock className="ml-4 text-accent" />
            <span>{moment(appointment.time).format("HH:mm")}</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            {statusIcons[appointment.status]}
            <span className={`badge ${statusColors[appointment.status]} px-3 py-2 text-xs font-bold uppercase`}>{appointment.status}</span>
          </div>
          {appointment.status === "pending" && (
            <div className="flex gap-2 mt-3">
              <button className="btn btn-sm btn-success" onClick={() => acceptAppointment(appointment, "approved")}>Accept</button>
              <button className="btn btn-sm btn-error" onClick={() => acceptAppointment(appointment, "rejected")}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ViewDocAppointmentRequests