// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const SignupModal = ({ onClose, onSwitchToLogin }) => {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const { signup } = useAuth();
//     const navigate = useNavigate();

//     const handleSignup = async (e) => {
//         e.preventDefault();
//         setError('');

//         if (!email.endsWith('@dsatm.edu.in')) {
//             return setError('A valid @dsatm.edu.in email is required.');
//         }
//         if (password.length < 6) {
//             return setError('Password must be at least 6 characters long.');
//         }
//         if (password !== confirmPassword) {
//             return setError('Passwords do not match.');
//         }

//         setLoading(true);
//         try {
//             await signup(email, password);
//             navigate('/hub');
//         } catch (err) {
//             setError('Failed to create an account. Email may already be in use.');
//         }
//         setLoading(false);
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md animate-fade-in-up">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-indigo-600">Sign Up</h2>
//                     <button onClick={onClose} className="text-gray-400 text-2xl hover:text-gray-600">&times;</button>
//                 </div>
//                 {error && <p className="bg-red-100 text-red-700 text-center p-3 rounded-md mb-4">{error}</p>}
//                 <form onSubmit={handleSignup} className="space-y-4">
//                     <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your-usn@dsatm.edu.in" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
//                     <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (6+ characters)" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
//                     <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm Password" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
//                     <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-medium transition-colors disabled:bg-indigo-400">
//                         {loading ? 'Creating Account...' : 'Create Account'}
//                     </button>
//                 </form>
//                 <p className="mt-4 text-sm text-gray-600 text-center">
//                     Already have an account?{' '}
//                     <button onClick={onSwitchToLogin} className="text-indigo-600 hover:underline font-medium">
//                         Log In
//                     </button>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default SignupModal;




import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupModal = ({ onClose, onSwitchToLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.endsWith('@dsatm.edu.in')) {
            return setError('A valid @dsatm.edu.in email is required.');
        }
        if (password.length < 6) {
            return setError('Password must be at least 6 characters long.');
        }
        if (password !== confirmPassword) {
            return setError('Passwords do not match.');
        }

        setLoading(true);
        try {
            await signup(email, password);
            navigate('/hub');
        } catch (err) {
            setError('Failed to create an account. Email may already be in use.');
        }
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
                
                .modal-container {
                    font-family: 'Inter', sans-serif;
                }

                .animate-fade-in-up {
                    animation: fadeInUp 0.3s ease-out forwards;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .gradient-border {
                    background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1));
                    border: 1px solid rgba(99, 102, 241, 0.2);
                }

                .input-dark:focus {
                    border-color: #6366f1;
                    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
                }

                .dramatic-button {
                    background-image: linear-gradient(to right, #6366f1, #a855f7, #ec4899, #a855f7, #6366f1);
                    background-size: 250% auto;
                    animation: gradient-flow 4s ease infinite;
                }

                @keyframes gradient-flow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>

            <div className="modal-container bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-500/20 p-8 w-full max-w-md animate-fade-in-up border border-slate-800">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-50">Sign Up</h2>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 text-3xl hover:text-indigo-400 transition-colors duration-200 hover:scale-110 transform"
                    >
                        ×
                    </button>
                </div>

                {error && (
                    <div className="bg-red-900/50 border border-red-700/50 text-red-200 text-center p-4 rounded-lg mb-6 backdrop-blur-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSignup} className="space-y-5">
                    <div>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder="your-usn@dsatm.edu.in" 
                            required 
                            className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
                        />
                    </div>

                    <div>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="Password (6+ characters)" 
                            required 
                            className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
                        />
                    </div>

                    <div>
                        <input 
                            type="password" 
                            value={confirmPassword} 
                            onChange={(e) => setConfirmPassword(e.target.value)} 
                            placeholder="Confirm Password" 
                            required 
                            className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="dramatic-button w-full text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-slate-400">
                        Already have an account?{' '}
                        <button 
                            onClick={onSwitchToLogin} 
                            className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors duration-200 hover:underline"
                        >
                            Log In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupModal;