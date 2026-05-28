import { useNavigate } from "react-router-dom"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import { FaPaw } from "react-icons/fa"

const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <section className="hero min-h-[80vh] bg-primary relative overflow-hidden">
        <div className="hero-overlay bg-opacity-60"></div>
        {/* Animated paw prints background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <FaPaw
              key={i}
              className="absolute text-white/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 2 + 1}rem`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`
              }}
            />
          ))}
        </div>
        <div className="hero-content text-center text-neutral-content relative z-10">
          <div className="max-w-md">
            <div className="flex items-center justify-center mb-8">
              <FaPaw className="text-6xl text-white mr-4" />
              <h1 className="text-5xl font-bold">Pawsitive</h1>
            </div>
            <p className="mb-8 text-lg">One stop solution for all your pet needs, from health care to supplies.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="btn btn-primary btn-lg hover:scale-105 transition-transform"
                onClick={() => navigate('/appointments')}
              >
                Book Appointment
              </button>
              <button 
                className="btn btn-secondary btn-lg hover:scale-105 transition-transform"
                onClick={() => navigate('/shop')}
              >
                Visit Store
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* E-commerce Feature */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <FaPaw className="text-4xl text-primary mb-4" />
                <h3 className="card-title text-xl">Pet Supplies Store</h3>
                <p>Explore our extensive range of pet products, including food, toys, and health supplies, all available online.</p>
                <div className="card-actions justify-end">
                  <button 
                    className="btn btn-primary mt-4"
                    onClick={() => navigate('/shop')}
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Community Feature */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <FaPaw className="text-4xl text-secondary mb-4" />
                <h3 className="card-title text-xl">Pet Owner Community</h3>
                <p>Join our community to share, learn, and get support from other pet owners like you.</p>
                <div className="card-actions justify-end">
                  <button 
                    className="btn btn-secondary mt-4"
                    onClick={() => navigate('/community')}
                  >
                    Join Community
                  </button>
                </div>
              </div>
            </div>

            {/* Appointment Feature */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <FaPaw className="text-4xl text-accent mb-4" />
                <h3 className="card-title text-xl">Easy Appointment Booking</h3>
                <p>Book appointments with top veterinarians with just a few clicks. Ensure your pet always gets the care it needs.</p>
                <div className="card-actions justify-end">
                  <button 
                    className="btn btn-accent mt-4"
                    onClick={() => navigate('/appointments')}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg leading-relaxed">
              We are dedicated to providing comprehensive care through our integrated platform that simplifies pet management by connecting you directly with veterinary services, a supportive community, and all the supplies your pet could ever need.
            </p>
          </div>
        </div>
      </section>

      {/* Pet Care Tips Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Pet Care Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pet Care Tip 1 */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title justify-center text-xl mb-4">Healthy Diets</h3>
                <p>Ensure your pet is getting a balanced diet that meets all their nutritional needs. Consult with vets for the best advice.</p>
                <div className="card-actions justify-center mt-4">
                  <button className="btn btn-primary">Learn More</button>
                </div>
              </div>
            </div>

            {/* Pet Care Tip 2 */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title justify-center text-xl mb-4">Regular Exercise</h3>
                <p>Regular walks and playtime are essential for your pet's physical health and emotional well-being.</p>
                <div className="card-actions justify-center mt-4">
                  <button className="btn btn-primary">Learn More</button>
                </div>
              </div>
            </div>

            {/* Pet Care Tip 3 */}
            <div className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title justify-center text-xl mb-4">Routine Check-ups</h3>
                <p>Maintaining a schedule for regular veterinary check-ups can help prevent many diseases and detect others early.</p>
                <div className="card-actions justify-center mt-4">
                  <button className="btn btn-primary">Learn More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Home