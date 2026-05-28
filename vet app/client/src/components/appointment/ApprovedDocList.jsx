import { useEffect, useState } from "react"
import { getApprovedDoctors } from "../../apis/vet/doctorApi"
import { Link } from "react-router-dom"
import { FaUserMd, FaStethoscope, FaMoneyBillWave, FaClock } from "react-icons/fa"

const ApprovedDocList = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchApprovedDotors()
  }, [])

  const fetchApprovedDotors = () => {
    getApprovedDoctors()
      .then((response) => {
        setDoctors(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }
  return (
    <div className="flex flex-wrap justify-start gap-6 p-2">
      {doctors.length > 0 ? (
        doctors.map((doctor) => (
          <div key={doctor._id} className="card w-80 bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all rounded-xl">
            <div className="card-body flex flex-col gap-2">
              <div className="flex items-center gap-3 mb-2">
                <FaUserMd className="text-primary text-2xl" />
                <h2 className="card-title text-lg font-bold">Dr. {doctor.firstName} {doctor.lastName}</h2>
              </div>
              <div className="flex items-center gap-2 text-base-content/80">
                <FaStethoscope className="text-secondary" />
                <span className="font-medium">{doctor.specialization}</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/80">
                <FaMoneyBillWave className="text-accent" />
                <span>Fees: <span className="font-semibold">$ {doctor.feesPerCunsaltation}</span></span>
              </div>
              <div className="flex items-center gap-2 text-base-content/80">
                <FaClock className="text-info" />
                <span>Timing: {doctor.timings.startTime} - {doctor.timings.endTime}</span>
              </div>
              <div className="card-actions justify-end mt-2">
                <Link to={`/appointment/booking/${doctor._id}`}>
                  <button className="btn btn-primary btn-sm px-6">View</button>
                </Link>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-base-content/70">No approved doctors found.</p>
      )}
    </div>
  )
}

export default ApprovedDocList