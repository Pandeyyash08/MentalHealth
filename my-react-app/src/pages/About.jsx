import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const therapists = [
    { 
      name: "Dr. Udit Narayan", 
      emoji: "👨‍⚕️", 
      specialty: "CBT & Anxiety", 
      bio: "15+ years helping clients find peace." 
    },
    { 
      name: "Dr. Shristy Solanki", 
      emoji: "👩‍⚕️", 
      specialty: "Mindfulness Coach", 
      bio: "Expert in meditative journaling techniques." 
    },
    { 
      name: "Dr. Sanjeev Chaurasia", 
      emoji: "👨‍⚕️", 
      specialty: "Mindfulness Coach", 
      bio: "Expert in meditative, yoga journaling techniques." 
    },
    { 
      name: "Dr. Yash Pandey", 
      emoji: "👨‍⚕️", 
      specialty: "CBT & Anxiety", 
      bio: "15+ years helping clients find peace." 
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-10 space-y-20 animate-fadeIn">
      <section className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl font-extrabold text-teal-900 leading-tight">Professional Support for Your Journey</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Serenity Journal connects self-reflection with professional expertise to provide a holistic approach to mental wellness.
        </p>
      </section>

      {/* Therapist Section */}
      <section>
        <h2 className="text-3xl font-bold text-teal-800 mb-10 text-center">Our Certified Experts</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {therapists.map((doc, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-teal-50 flex gap-8 items-center hover:shadow-md transition-shadow">
              
              {/* Profile Circle with Increased Emoji Size */}
              <div className="w-28 h-28 bg-teal-100 rounded-full flex-shrink-0 flex items-center justify-center text-6xl shadow-inner border-4 border-white">
                {doc.emoji}
              </div>
              
              <div className="space-y-1">
                <h4 className="text-2xl font-bold text-teal-900 flex items-center gap-2">
                  {doc.name} <span className="text-2xl">{doc.emoji}</span>
                </h4>
                <p className="text-teal-600 font-semibold text-lg">{doc.specialty}</p>
                <p className="text-gray-500 leading-relaxed">{doc.bio}</p>
                <button className="mt-4 text-teal-800 font-black text-sm underline hover:text-teal-600 transition-colors uppercase tracking-wider">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resources CTA */}
      <section className="bg-teal-900 rounded-[3rem] p-16 text-center text-white shadow-2xl">
        <h2 className="text-4xl font-black mb-6">Need Immediate Assistance?</h2>
        <p className="text-teal-100 mb-10 max-w-xl mx-auto text-lg leading-relaxed italic">
          Access our library of educational resources, coping strategies, and crisis support hotlines.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <Link 
            to="/blog" 
            className="bg-white text-teal-900 px-10 py-4 rounded-2xl font-black text-lg hover:bg-teal-50 transition-all transform hover:scale-110 shadow-lg"
          >
            Educational Blog
          </Link>
          
          <Link 
            to="/crisis" 
            className="bg-red-500 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-red-600 transition-all transform hover:scale-110 shadow-lg"
          >
            Get Crisis Help
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;