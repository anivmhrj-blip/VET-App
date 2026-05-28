import { useEffect, useState } from "react";
import { getProfile, deleteProfile } from "../../apis/petprofile/petsProfile";
import SideBar from "../../components/SideBar";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../apis/auth/userApi";
import PetProfileForm from "../../components/modals/PetProfileForm";
import UpdateDocInfo from "../../components/modals/UpdateDocInfo";
import ViewUserAppointment from "../../components/appointment/ViewUserAppointment";
import { FaUser, FaPaw, FaCalendarAlt, FaVenusMars, FaInfoCircle, FaEdit, FaSignOutAlt, FaUserMd, FaTrash } from "react-icons/fa";
// import { ChatState } from "../../context/chatProvider";

const Profile = () => {
  // const { user } = ChatState();
  const user = JSON.parse(localStorage.getItem("userInfo"));
  // console.log(user) 
  const [profile, setProfile] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = () => {
    getProfile()
      .then((data) => {
        setProfile(data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDeleteProfile = async (petId) => {
    if (window.confirm("Are you sure you want to delete this pet profile?")) {
      try {
        await deleteProfile(petId);
        fetchProfile(); // Refresh the profile list after deletion
      } catch (err) {
        console.log(err);
      }
    }
  };

  const logoutHandler = () => {
    logoutUser();
    navigate("/login");
  };

  const calculateAge = (birthdate) => {
    const today = new Date();
    const birthDate = new Date(birthdate);
    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();

    if (ageMonths < 0 || (ageMonths === 0 && today.getDate() < birthDate.getDate())) {
      ageYears--;
      ageMonths = 12 + ageMonths;
    }

    if (today.getDate() < birthDate.getDate()) {
      ageMonths--;
    }

    return `${ageYears} years and ${ageMonths} months`;
  };

  return (
    <SideBar>
      <main className="container mx-auto py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* User Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-base-100 shadow-xl rounded-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <img 
                        src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${user.pic}`} 
                        className="w-32 h-32 rounded-full border-4 border-primary object-cover"
                        onError={e => e.target.src = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"}
                        alt="Profile"
                      />
                      <div className="absolute bottom-0 right-0 bg-primary text-primary-content rounded-full p-2">
                        <FaUser className="w-4 h-4" />
                      </div>
                    </div>
                    <h1 className="text-2xl font-bold mt-4 text-center">
                      {`${user.isDoctor ? "Dr. " : ""}${user.name}`}
                    </h1>
                    <p className="text-base-content/70 mt-1">{user.email}</p>
                  </div>
                </div>
                
                <div className="bg-base-200 p-6">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <FaEdit className="text-primary" /> Settings
                  </h2>
                  <ul className="space-y-3">
                    {Array.isArray(profile) && profile.map((p, i) => (
                      <li key={i} className="hover:bg-base-300 rounded-lg transition-colors">
                        <PetProfileForm 
                          headingText="Edit Profile" 
                          button1Text="Edit pet profile" 
                          button2Text="Edit" 
                          refreshProfile={fetchProfile} 
                          petId={p._id} 
                          initialPetName={p.pet_name} 
                          initialAge={p.age} 
                          initialSpecies={p.species} 
                          initialBreed={p.breed} 
                          initialGender={p.gender} 
                          initialBirthdate={p.birthdate} 
                          initialDescription={p.description} 
                          initialImage={p.image} 
                          isEditMode={true} 
                        />
                      </li>
                    ))}
                    {user.isDoctor === false && (
                      <li className="hover:bg-base-300 rounded-lg transition-colors">
                        <Link to="/profile/register-as-vet" className="flex items-center gap-2 p-2">
                          <FaUserMd className="text-primary" /> Register as vet
                        </Link>
                      </li>
                    )}
                    {user.isDoctor === true && (
                      <li className="hover:bg-base-300 rounded-lg transition-colors">
                        <UpdateDocInfo docId={user._id} />
                      </li>
                    )}
                    <li 
                      className="hover:bg-base-300 rounded-lg transition-colors cursor-pointer"
                      onClick={logoutHandler}
                    >
                      <div className="flex items-center gap-2 p-2 text-error">
                        <FaSignOutAlt /> Logout
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Pet Profiles and Appointments */}
            <div className="lg:col-span-3 space-y-6">
              {Array.isArray(profile) && profile.length > 0 ? (
                profile.map((p, i) => (
                  <div key={i} className="bg-base-100 shadow-xl rounded-lg overflow-hidden">
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                          <FaPaw className="text-primary" /> Pet Profile
                        </h2>
                        <div className="flex gap-2">
                          <PetProfileForm 
                            headingText="Edit Profile" 
                            button1Text="Edit pet profile" 
                            button2Text="Edit" 
                            refreshProfile={fetchProfile} 
                            petId={p._id} 
                            initialPetName={p.pet_name} 
                            initialAge={p.age} 
                            initialSpecies={p.species} 
                            initialBreed={p.breed} 
                            initialGender={p.gender} 
                            initialBirthdate={p.birthdate} 
                            initialDescription={p.description} 
                            initialImage={p.image} 
                            isEditMode={true} 
                          />
                          <button 
                            onClick={() => handleDeleteProfile(p._id)}
                            className="btn btn-error btn-sm"
                          >
                            <FaTrash /> Delete
                          </button>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="flex justify-center">
                          <img 
                            src={`${import.meta.env.VITE_BACKEND_IMAGE_URL}/${p.image}`} 
                            className="w-48 h-48 rounded-lg object-cover shadow-lg"
                            alt={p.pet_name}
                            onError={e => e.target.src = "/no_image_found.png"}
                          />
                        </div>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Pet Name</h3>
                              <p>{p.pet_name}</p>
                            </div>
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Species</h3>
                              <p>{p.species}</p>
                            </div>
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Breed</h3>
                              <p>{p.breed}</p>
                            </div>
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Gender</h3>
                              <p className="flex items-center gap-2">
                                <FaVenusMars /> {p.gender}
                              </p>
                            </div>
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Birthdate</h3>
                              <p className="flex items-center gap-2">
                                <FaCalendarAlt /> {new Date(p.birthdate).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="bg-base-200 p-4 rounded-lg">
                              <h3 className="font-semibold text-primary mb-2">Age</h3>
                              <p>{calculateAge(p.birthdate)}</p>
                            </div>
                          </div>
                          <div className="bg-base-200 p-4 rounded-lg">
                            <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                              <FaInfoCircle /> Description
                            </h3>
                            <p className="text-base-content/80">{p.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-base-100 shadow-xl rounded-lg p-8 text-center">
                  <h2 className="text-2xl font-bold mb-4">No Pet Profile Found</h2>
                  <p className="text-base-content/70 mb-6">Your pet's profile hasn't been created yet.</p>
                  <PetProfileForm 
                    headingText="Create Profile" 
                    button1Text="Create Profile" 
                    button2Text="Create" 
                    refreshProfile={fetchProfile} 
                  />
                </div>
              )}

              {/* Appointments Section */}
              <div className="bg-base-100 shadow-xl rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <FaCalendarAlt className="text-primary" /> Your Appointments
                </h2>
                <ViewUserAppointment />
              </div>
            </div>
          </div>
        </div>
      </main>
    </SideBar>
  )
}

export default Profile