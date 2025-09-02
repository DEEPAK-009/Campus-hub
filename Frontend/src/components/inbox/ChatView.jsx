// import React, { useState, useEffect, useRef } from 'react';
// import { useAuth } from '../../context/AuthContext';
// import { db } from '../../firebase';
// import { doc, updateDoc, getDoc, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
// import io from 'socket.io-client';

// // Connect to the chat server you just created
// const socket = io.connect("http://localhost:4000");

// const useUserProfile = (userId) => {
//     const [user, setUser] = useState(null);
//     useEffect(() => {
//         if (!userId) return;
//         const fetchUser = async () => {
//             const userRef = doc(db, 'users', userId);
//             const userSnap = await getDoc(userRef);
//             if (userSnap.exists()) {
//                 setUser(userSnap.data());
//             }
//         };
//         fetchUser();
//     }, [userId]);
//     return user;
// };

// export default function ChatView({ request }) {
//     const { currentUser } = useAuth();
//     const [message, setMessage] = useState('');
//     const [messageList, setMessageList] = useState([]);
//     const messagesEndRef = useRef(null);

//     const otherUserId = request?.senderId === currentUser.uid ? request?.recipientId : request?.senderId;
//     const otherUserProfile = useUserProfile(otherUserId);
    
//     // Effect for Socket.IO connection
//     useEffect(() => {
//         if (request?.id) {
//             socket.emit('join_room', request.id);
//         }
//     }, [request?.id]);
    
//     // Effect for listening to Firestore for chat messages
//     useEffect(() => {
//         if (!request?.id) return;
//         const messagesRef = collection(db, "requests", request.id, "messages");
//         const q = query(messagesRef, orderBy("createdAt"));

//         const unsubscribe = onSnapshot(q, (querySnapshot) => {
//             const messages = querySnapshot.docs.map(doc => doc.data());
//             setMessageList(messages);
//         });

//         return () => unsubscribe();
//     }, [request?.id]);


//     useEffect(() => {
//         messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messageList]);

//     if (!request) {
//         return <div className="flex-grow flex items-center justify-center bg-gray-50"><p className="text-gray-500">Select a conversation to view details.</p></div>;
//     }

//     const handleRequestUpdate = async (newStatus) => {
//         const requestRef = doc(db, 'requests', request.id);
//         await updateDoc(requestRef, { status: newStatus });
//     };
    
//     const sendMessage = async (e) => {
//         e.preventDefault();
//         if (message.trim() === '') return;

//         const messageData = {
//             authorId: currentUser.uid,
//             message: message,
//             createdAt: serverTimestamp(),
//             time: new Date(Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//         };
        
//         // Save message to Firestore for persistence
//         const messagesRef = collection(db, "requests", request.id, "messages");
//         await addDoc(messagesRef, messageData);
        
//         // Emit message via Socket.IO for real-time update (optional but good for instant feel)
//         socket.emit('send_message', { room: request.id, ...messageData });
        
//         setMessage('');
//     };

//     const isReceiver = currentUser.uid === request.recipientId;

//     return (
//         <div className="flex-grow flex flex-col bg-white">
//             <div className="p-4 border-b">
//                 <h3 className="font-bold text-lg">{otherUserProfile?.fullName || '...'}</h3>
//                 <p className="text-sm text-gray-500">Regarding: {request.postTitle}</p>
//             </div>
            
//             <div className="flex-grow p-4 space-y-4 overflow-y-auto">
//                 {messageList.map((msg, index) => (
//                     <div key={index} className={`flex ${currentUser.uid === msg.authorId ? 'justify-end' : 'justify-start'}`}>
//                         <div className={`p-3 rounded-lg max-w-xs ${currentUser.uid === msg.authorId ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>
//                             <p className="text-sm">{msg.message}</p>
//                             <p className={`text-xs mt-1 text-right ${currentUser.uid === msg.authorId ? 'text-indigo-200' : 'text-gray-500'}`}>{msg.time}</p>
//                         </div>
//                     </div>
//                 ))}
//                 <div ref={messagesEndRef} />
//             </div>
            
//             <div className="p-4 bg-gray-50 border-t">
//                 { isReceiver && request.status === 'pending' && (
//                      <div className="flex justify-center space-x-4">
//                         <button onClick={() => handleRequestUpdate('accepted')} className="bg-green-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600">Accept</button>
//                         <button onClick={() => handleRequestUpdate('rejected')} className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-600">Reject</button>
//                     </div>
//                 )}
                
//                 { request.status === 'accepted' && (
//                     <form onSubmit={sendMessage} className="flex">
//                         <input 
//                             type="text" 
//                             value={message}
//                             onChange={(e) => setMessage(e.target.value)}
//                             placeholder="Write a message..." 
//                             className="flex-grow p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
//                         <button type="submit" className="bg-indigo-600 text-white px-4 rounded-r-lg hover:bg-indigo-700">Send</button>
//                     </form>
//                 )}
//                  { request.status === 'rejected' && (
//                     <p className="text-center text-sm text-red-500">This request has been rejected.</p>
//                  )}
//                  { request.status !== 'pending' && !isReceiver && (
//                     <p className="text-center text-sm text-gray-500">Your request was {request.status}.</p>
//                 )}
//             </div>
//         </div>
//     );
// }



import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../firebase';
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import io from 'socket.io-client';

const socket = io.connect('http://localhost:4000');

const useUserProfile = (userId) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!userId) return;
    const fetchUser = async () => {
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUser(userSnap.data());
      }
    };
    fetchUser();
  }, [userId]);
  return user;
};

export default function ChatView({ request }) {
  const { currentUser } = useAuth();
  const [message, setMessage] = useState('');
  const [messageList, setMessageList] = useState([]);
  const messagesEndRef = useRef(null);

  const otherUserId =
    request?.senderId === currentUser.uid
      ? request?.recipientId
      : request?.senderId;
  const otherUserProfile = useUserProfile(otherUserId);

  useEffect(() => {
    if (request?.id) {
      socket.emit('join_room', request.id);
    }
  }, [request?.id]);

  useEffect(() => {
    if (!request?.id) return;
    const messagesRef = collection(db, 'requests', request.id, 'messages');
    const q = query(messagesRef, orderBy('createdAt'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const messages = querySnapshot.docs.map((doc) => doc.data());
      setMessageList(messages);
    });

    return () => unsubscribe();
  }, [request?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messageList]);

  if (!request) {
    return (
      <div className="flex-grow flex items-center justify-center bg-slate-950">
        <p className="text-slate-500">Select a conversation to view details.</p>
      </div>
    );
  }

  const handleRequestUpdate = async (newStatus) => {
    const requestRef = doc(db, 'requests', request.id);
    await updateDoc(requestRef, { status: newStatus });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (message.trim() === '') return;

    const messageData = {
      authorId: currentUser.uid,
      message: message,
      createdAt: serverTimestamp(),
      time: new Date(Date.now()).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const messagesRef = collection(db, 'requests', request.id, 'messages');
    await addDoc(messagesRef, messageData);

    socket.emit('send_message', { room: request.id, ...messageData });

    setMessage('');
  };

  const isReceiver = currentUser.uid === request.recipientId;

  return (
    <div className="flex-grow flex flex-col bg-slate-950">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center space-x-3 sticky top-0 z-10">
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
          {otherUserProfile?.fullName?.[0] || "?"}
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-200">
            {otherUserProfile?.fullName || '...'}
          </h3>
          <p className="text-sm text-slate-400 truncate">
            Regarding: {request.postTitle}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow p-4 space-y-4 overflow-y-auto custom-scroll">
        {messageList.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              currentUser.uid === msg.authorId ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`p-3 rounded-2xl max-w-xs shadow-md transition ${
                currentUser.uid === msg.authorId
                  ? 'bg-indigo-600 text-white hover:shadow-indigo-500/30'
                  : 'bg-slate-800 text-slate-200 hover:shadow-slate-500/20'
              }`}
            >
              <p className="text-sm">{msg.message}</p>
              <p
                className={`text-xs mt-1 text-right ${
                  currentUser.uid === msg.authorId
                    ? 'text-indigo-200'
                    : 'text-slate-400'
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer */}
      <div className="p-4 bg-slate-900 border-t border-slate-800">
        {isReceiver && request.status === 'pending' && (
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => handleRequestUpdate('accepted')}
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition"
            >
              Accept
            </button>
            <button
              onClick={() => handleRequestUpdate('rejected')}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition"
            >
              Reject
            </button>
          </div>
        )}

        {request.status === 'accepted' && (
          <form onSubmit={sendMessage} className="flex items-center space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a message..."
              className="flex-grow p-3 rounded-xl bg-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition shadow-md"
            >
              Send
            </button>
          </form>
        )}

        {request.status === 'rejected' && (
          <p className="text-center text-sm text-red-500">
            This request has been rejected.
          </p>
        )}
        {request.status !== 'pending' && !isReceiver && (
          <p className="text-center text-sm text-slate-500">
            Your request was {request.status}.
          </p>
        )}
      </div>
    </div>
  );
}
