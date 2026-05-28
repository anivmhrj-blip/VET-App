import { useEffect, useState } from 'react';
import { appointmentSatus, getDocAppoiments } from '../../apis/vet/appointment';
import moment from 'moment';
import { FaUser, FaCalendarAlt, FaClock, FaCheckCircle, FaTimesCircle, FaHourglassHalf, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useToast } from '../../context/toastProvider';
import SideBar from '../../components/SideBar';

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

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const { showToast } = useToast();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    getDocAppoiments()
      .then((response) => {
        setAppointments(response.data);
      })
      .catch((err) => {
        console.error(err);
        showToast('Failed to fetch appointments', 'error');
      });
  };

  const acceptAppointment = (appointment, status) => {
    appointmentSatus(appointment, status)
      .then(() => {
        showToast(`Appointment ${status} successfully`, 'success');
        fetchAppointments();
      })
      .catch((err) => {
        console.error(err);
        showToast('Failed to update appointment status', 'error');
      });
  };

  const filteredAppointments = selectedStatus === 'all' 
    ? appointments 
    : appointments.filter(app => app.status === selectedStatus);

  const getStatusCount = (status) => {
    return appointments.filter(app => app.status === status).length;
  };

  return (
    <SideBar>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Appointment Management</h1>
        
        {/* Status Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="stat bg-base-100 shadow rounded-lg">
            <div className="stat-title">Total Appointments</div>
            <div className="stat-value">{appointments.length}</div>
          </div>
          <div className="stat bg-warning/20 shadow rounded-lg">
            <div className="stat-title">Pending</div>
            <div className="stat-value">{getStatusCount('pending')}</div>
          </div>
          <div className="stat bg-success/20 shadow rounded-lg">
            <div className="stat-title">Approved</div>
            <div className="stat-value">{getStatusCount('approved')}</div>
          </div>
          <div className="stat bg-error/20 shadow rounded-lg">
            <div className="stat-title">Rejected</div>
            <div className="stat-value">{getStatusCount('rejected')}</div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex gap-2 mb-6">
          <select 
            className="select select-bordered w-full max-w-xs"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="all">All Appointments</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Appointments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.length === 0 ? (
            <div className="col-span-full text-center text-base-content/70 py-8">
              No appointments found for the selected status.
            </div>
          ) : (
            filteredAppointments.map((appointment, index) => (
              <div key={index} className="bg-base-100 shadow-xl rounded-xl p-5 flex flex-col gap-3 border border-base-200">
                <div className="flex items-center gap-3 mb-2">
                  <FaUser className="text-primary text-xl" />
                  <span className="font-semibold text-lg">{appointment.userInfo.name}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaEnvelope className="text-info" />
                  <span className="text-sm">{appointment.userInfo.email}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCalendarAlt className="text-secondary" />
                  <span>{moment(appointment.date).format("DD MMM YYYY")}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaClock className="text-accent" />
                  <span>{moment(appointment.time).format("HH:mm")}</span>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  {statusIcons[appointment.status]}
                  <span className={`badge ${statusColors[appointment.status]} px-3 py-2 text-xs font-bold uppercase`}>
                    {appointment.status}
                  </span>
                </div>

                {appointment.status === "pending" && (
                  <div className="flex gap-2 mt-3">
                    <button 
                      className="btn btn-sm btn-success flex-1"
                      onClick={() => acceptAppointment(appointment, "approved")}
                    >
                      Accept
                    </button>
                    <button 
                      className="btn btn-sm btn-error flex-1"
                      onClick={() => acceptAppointment(appointment, "rejected")}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </SideBar>
  );
};

export default DoctorAppointments; 