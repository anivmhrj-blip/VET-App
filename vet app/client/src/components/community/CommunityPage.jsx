import React, { useState } from 'react';
import { FaPaw, FaDog, FaCat, FaHeart, FaExclamationTriangle, FaPhone, FaAmbulance, FaHospital } from 'react-icons/fa';

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState('facts');

  const petFacts = [
    {
      title: "Dogs",
      icon: <FaDog className="text-4xl text-primary mb-4" />,
      facts: [
        "Dogs' sense of smell is about 40 times greater than humans",
        "A dog's nose print is unique, just like a human's fingerprint",
        "Dogs can understand up to 250 words and gestures",
        "The average dog can run about 19 mph",
        "Dogs have three eyelids, including one to keep their eyes moist"
      ]
    },
    {
      title: "Cats",
      icon: <FaCat className="text-4xl text-secondary mb-4" />,
      facts: [
        "Cats spend 70% of their lives sleeping",
        "A cat's whiskers help them determine if they can fit through a space",
        "Cats can make over 100 different vocal sounds",
        "A cat's nose print is unique, just like a human's fingerprint",
        "Cats can jump up to 6 times their body length"
      ]
    }
  ];

  const dosAndDonts = [
    {
      category: "General Pet Care",
      icon: <FaPaw className="text-4xl text-primary mb-4" />,
      dos: [
        "Regular veterinary check-ups",
        "Keep vaccinations up to date",
        "Provide fresh water daily",
        "Maintain a clean living environment",
        "Regular exercise and playtime"
      ],
      donts: [
        "Never leave pets in hot cars",
        "Don't feed human food without vet approval",
        "Avoid using human medications",
        "Don't skip regular exercise",
        "Never leave pets unsupervised with children"
      ]
    }
  ];

  const emergencyTips = [
    {
      title: "Emergency Signs",
      icon: <FaExclamationTriangle className="text-4xl text-error mb-4" />,
      tips: [
        "Difficulty breathing or rapid breathing",
        "Seizures or convulsions",
        "Unconsciousness or collapse",
        "Severe bleeding or injury",
        "Ingestion of toxic substances",
        "Heat stroke symptoms"
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Pet Community</h1>
        <p className="text-lg text-gray-600">Your trusted source for pet care information and tips</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="tabs tabs-boxed">
          <button 
            className={`tab ${activeTab === 'facts' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('facts')}
          >
            Pet Facts
          </button>
          <button 
            className={`tab ${activeTab === 'care' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('care')}
          >
            Care Guide
          </button>
          <button 
            className={`tab ${activeTab === 'emergency' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('emergency')}
          >
            Emergency Tips
          </button>
        </div>
      </div>

      {/* Content Sections */}
      {activeTab === 'facts' && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">Interesting Pet Facts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {petFacts.map((petType, index) => (
              <div key={index} className="bg-base-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center">
                  {petType.icon}
                  <h3 className="text-xl font-bold mb-4">{petType.title}</h3>
                </div>
                <ul className="list-disc list-inside space-y-3">
                  {petType.facts.map((fact, factIndex) => (
                    <li key={factIndex} className="text-base-content hover:text-primary transition-colors duration-300">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'care' && (
        <section>
          <h2 className="text-2xl font-semibold mb-6 text-center">Pet Care Guide</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dosAndDonts.map((category, index) => (
              <div key={index} className="bg-base-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center">
                  {category.icon}
                  <h3 className="text-xl font-bold mb-4">{category.category}</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-success/10 p-4 rounded-lg">
                    <h4 className="font-semibold text-success mb-3 flex items-center gap-2">
                      <FaHeart className="text-success" /> Do's
                    </h4>
                    <ul className="list-disc list-inside space-y-2">
                      {category.dos.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-base-content hover:text-success transition-colors duration-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-error/10 p-4 rounded-lg">
                    <h4 className="font-semibold text-error mb-3 flex items-center gap-2">
                      <FaExclamationTriangle className="text-error" /> Don'ts
                    </h4>
                    <ul className="list-disc list-inside space-y-2">
                      {category.donts.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-base-content hover:text-error transition-colors duration-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'emergency' && (
        <section>
          <div className="bg-error/10 p-6 rounded-lg mb-8 animate-pulse">
            <div className="flex items-center justify-center gap-4 mb-4">
              <FaAmbulance className="text-4xl text-error" />
              <h2 className="text-3xl font-bold text-error">Emergency Information</h2>
              <FaAmbulance className="text-4xl text-error" />
            </div>
            <p className="text-center text-lg mb-4">In case of emergency, contact your veterinarian immediately!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Emergency Signs */}
            <div className="bg-base-100 p-6 rounded-lg shadow-lg border-2 border-error">
              <div className="text-center mb-6">
                <FaExclamationTriangle className="text-5xl text-error mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-error">Emergency Signs</h3>
              </div>
              <ul className="space-y-4">
                {emergencyTips[0].tips.map((tip, index) => (
                  <li key={index} className="flex items-center gap-3 p-3 bg-error/5 rounded-lg hover:bg-error/10 transition-colors duration-300">
                    <FaExclamationTriangle className="text-error flex-shrink-0" />
                    <span className="text-base-content font-medium">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-base-100 p-6 rounded-lg shadow-lg border-2 border-primary">
              <div className="text-center mb-6">
                <FaPhone className="text-5xl text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary">Emergency Contacts</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors duration-300">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <FaHospital className="text-primary" />
                    Local Veterinary Emergency
                  </h4>
                  <p className="text-lg font-semibold">9841454483</p>
                  <p className="text-sm text-gray-600">24/7 Emergency Service</p>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors duration-300">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <FaAmbulance className="text-primary" />
                    Pet Poison Control
                  </h4>
                  <p className="text-lg font-semibold">01-5260483</p>
                  <p className="text-sm text-gray-600">Available 24/7</p>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors duration-300">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <FaPaw className="text-primary" />
                    Nearest Animal Hospital
                  </h4>
                  <p className="text-lg font-semibold">01-5542415</p>
                  <p className="text-sm text-gray-600">Open 24/7</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Instructions */}
          <div className="mt-8 bg-base-100 p-6 rounded-lg shadow-lg border-2 border-warning">
            <h3 className="text-2xl font-bold text-warning mb-4 text-center">What to Do in an Emergency</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-warning/10 rounded-lg">
                <h4 className="font-bold mb-2">1. Stay Calm</h4>
                <p>Keep your pet calm and comfortable while preparing for transport</p>
              </div>
              <div className="p-4 bg-warning/10 rounded-lg">
                <h4 className="font-bold mb-2">2. Call Ahead</h4>
                <p>Contact the veterinary clinic to alert them of your arrival</p>
              </div>
              <div className="p-4 bg-warning/10 rounded-lg">
                <h4 className="font-bold mb-2">3. Safe Transport</h4>
                <p>Transport your pet in a secure carrier or wrapped in a blanket</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default CommunityPage; 