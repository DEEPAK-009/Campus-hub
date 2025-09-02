// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import LoginModal from '../components/LoginModal';
// import SignupModal from '../components/SignupModal';

// const HomePage = () => {
//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [showSignupModal, setShowSignupModal] = useState(false);

//   // SVG path data for icons
//   const features = [
//     {
//       title: "Connect",
//       desc: "Find teammates for projects, hackathons, and study groups.",
//       icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 01-3.71-3.71A3 3 0 017 10h4a3 3 0 013 3v1",
//     },
//     {
//       title: "Discover",
//       desc: "Stay updated with the latest events and opportunities on campus.",
//       icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
//     },
//     {
//       title: "Grow",
//       desc: "Develop your skills and build a portfolio of impressive projects.",
//       icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
//     },
//   ];

//   return (
//     <>
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//         {/* Navigation */}
//         <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center h-16">
//               <h1 className="text-2xl font-bold text-indigo-600">CampusHub</h1>
//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => setShowLoginModal(true)}
//                   className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   Login
//                 </button>
//                 <button
//                   onClick={() => setShowSignupModal(true)}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   Sign Up
//                 </button>
//               </div>
//             </div>
//           </div>
//         </nav>

//         {/* Hero Section */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//           <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
//             Find Your Team on <span className="text-indigo-600">Campus</span>
//           </h1>
//           <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
//             The ultimate platform to connect with students, join projects, and collaborate on the next big thing.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={() => setShowSignupModal(true)}
//               className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105"
//             >
//               Get Started
//             </button>
//           </div>
//         </div>

//         {/* Features Section */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-8">
//           {features.map((feature) => (
//             <div
//               key={feature.title}
//               className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow transform hover:-translate-y-2"
//             >
//               <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
//               <p className="text-gray-600">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Render Modals */}
//       {showLoginModal && (
//         <LoginModal
//           onClose={() => setShowLoginModal(false)}
//           onSwitchToSignup={() => {
//             setShowLoginModal(false);
//             setShowSignupModal(true);
//           }}
//         />
//       )}
//       {showSignupModal && (
//         <SignupModal
//           onClose={() => setShowSignupModal(false)}
//           onSwitchToLogin={() => {
//             setShowSignupModal(false);
//             setShowLoginModal(true);
//           }}
//         />
//       )}
//     </>
//   );
// };

// export default HomePage;





import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoginModal from '../components/LoginModal';
import SignupModal from '../components/SignupModal';

const HomePage = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  // Scroll effect for navbar
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (window.scrollY > 10) {
        navbar?.classList.add('bg-slate-950/70', 'backdrop-blur-xl', 'border-slate-800');
        navbar.style.boxShadow = '0 0 15px rgba(99, 102, 241, 0.3)';
      } else {
        navbar?.classList.remove('bg-slate-950/70', 'backdrop-blur-xl', 'border-slate-800');
        navbar.style.boxShadow = 'none';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal on scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.2
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Connect",
      desc: "Find teammates for projects, hackathons, and study groups with our smart matching algorithm.",
      icon: "users",
      hoverColor: "hover:border-indigo-500/50"
    },
    {
      title: "Discover", 
      desc: "Stay updated with the latest events, workshops, and opportunities happening on your campus.",
      icon: "compass",
      hoverColor: "hover:border-purple-500/50"
    },
    {
      title: "Grow",
      desc: "Develop your skills and build a powerful portfolio by collaborating on impactful projects.",
      icon: "trending-up", 
      hoverColor: "hover:border-emerald-500/50"
    },
  ];

  const renderIcon = (iconName) => {
    const iconPaths = {
      users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 01-3.71-3.71A3 3 0 017 10h4a3 3 0 013 3v1",
      compass: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      "trending-up": "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    };
    
    return (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPaths[iconName]} />
      </svg>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0a14', color: '#e2e8f0' }}>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@800&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }

        .animated-gradient {
          background: linear-gradient(270deg, #818cf8, #c084fc, #5eead4);
          background-size: 600% 600%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientShift 8s ease infinite;
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .dramatic-button {
          background-image: linear-gradient(to right, #6366f1, #a855f7, #ec4899, #a855f7, #6366f1);
          background-size: 250% auto;
          animation: gradient-flow 4s ease infinite;
        }
        
        .logo-text {
          font-family: 'Poppins', sans-serif;
          background-image: linear-gradient(to right, #a5b4fc, #c084fc, #f9a8d4, #c084fc, #a5b4fc);
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradient-flow 6s ease infinite;
        }
        
        @keyframes gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* Navigation */}
      <nav id="navbar" className="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center space-x-3">
            <h1 className="logo-text text-4xl font-extrabold tracking-tight">CampusHub</h1>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setShowLoginModal(true)}
              className="text-slate-300 font-medium hover:text-indigo-400 transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => setShowSignupModal(true)}
              className="dramatic-button text-white font-semibold px-5 py-2 rounded-lg shadow-lg shadow-indigo-500/50 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/60 transform transition-all duration-300"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-28 pb-12 relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-20" 
          style={{
            backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px), linear-gradient(to right, rgba(99, 102, 241, 0.3) 1px, #0a0a14 1px)`,
            backgroundSize: '4rem 4rem'
          }}
        ></div>
        
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6 relative z-10">
          <div className="text-center md:text-left reveal">
            <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6 text-slate-50">
              Forge Your <span className="animated-gradient">Dream Team</span> on Campus.
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-lg mx-auto md:mx-0">
              The ultimate platform to connect with students, launch projects, and build the future, together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => setShowSignupModal(true)}
                className="flex items-center justify-center bg-indigo-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/40 hover:bg-indigo-500 hover:-translate-y-1 transition-all duration-300"
              >
                Get Started Free
                <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="reveal animate-float">
            <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:"#a855f7", stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:"#6366f1", stopOpacity:1}} />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <g opacity="0.3" filter="url(#glow)">
                <circle cx="200" cy="200" r="150" stroke="url(#grad1)" strokeWidth="2" fill="none"/>
                <circle cx="200" cy="200" r="120" stroke="url(#grad1)" strokeWidth="2" fill="none" strokeDasharray="4"/>
              </g>
              <g fill="#c7d2fe">
                <circle cx="200" cy="50" r="10" />
                <circle cx="330" cy="110" r="10" />
                <circle cx="330" cy="290" r="10" />
                <circle cx="200" cy="350" r="10" />
                <circle cx="70" cy="290" r="10" />
                <circle cx="70" cy="110" r="10" />
              </g>
              <g stroke="#6366f1" strokeWidth="2" opacity="0.6">
                <path d="M 200 50 L 330 110" />
                <path d="M 330 110 L 330 290" />
                <path d="M 330 290 L 200 350" />
                <path d="M 200 350 L 70 290" />
                <path d="M 70 290 L 70 110" />
                <path d="M 70 110 L 200 50" />
                <path d="M 70 110 L 330 290" />
                <path d="M 330 110 L 70 290" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24" style={{ backgroundColor: '#11111b' }}>
        <div className="container mx-auto text-center px-6">
          <div className="reveal">
            <h2 className="text-4xl font-bold text-slate-50 mb-4">Everything You Need to Succeed</h2>
            <p className="text-lg text-slate-400 mb-16 max-w-3xl mx-auto">
              CampusHub provides the tools to bring your ideas to life and achieve your academic and professional goals.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`reveal p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 shadow-lg cursor-pointer transition-all duration-300 ${feature.hoverColor} hover:-translate-y-2`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-slate-800 rounded-full p-4 inline-block mb-4">
                  <div className={`h-8 w-8 ${
                    feature.title === 'Connect' ? 'text-indigo-400' : 
                    feature.title === 'Discover' ? 'text-purple-400' : 'text-emerald-400'
                  }`}>
                    {renderIcon(feature.icon)}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-50 mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24" style={{ backgroundColor: '#0a0a14' }}>
        <div className="container mx-auto px-6 text-center">
          <div className="reveal p-12 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-slate-800 shadow-2xl">
            <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of students and start your journey of collaboration and innovation today.
            </p>
            <button
              onClick={() => setShowSignupModal(true)}
              className="bg-white text-indigo-700 font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Sign Up Now - It's Free!
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#0a0a14' }} className="border-t border-slate-900">
        <div className="container mx-auto py-8 px-6 text-center text-slate-500">
          <p>&copy; 2025 CampusHub. All rights reserved. Let's build the future.</p>
        </div>
      </footer>

      {/* Render Modals */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onSwitchToSignup={() => {
            setShowLoginModal(false);
            setShowSignupModal(true);
          }}
        />
      )}
      {showSignupModal && (
        <SignupModal
          onClose={() => setShowSignupModal(false)}
          onSwitchToLogin={() => {
            setShowSignupModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </div>
  );
};

export default HomePage;

