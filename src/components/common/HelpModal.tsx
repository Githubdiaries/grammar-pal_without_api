import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, X, Loader2, Mail, Send } from "lucide-react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
}

export const HelpModal = ({ isOpen, onClose, user }: HelpModalProps) => {
  const [messages, setMessages] = useState<any[]>([
    {
      sender: 'admin',
      message: 'Hello! I am your GrammarPal teacher. How can I help you today?',
      created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // ← FIXED SAFE 2026: Reset messages when user changes to prevent privacy leak
  useEffect(() => {
    setMessages([
      {
        sender: 'admin',
        message: 'Hello! I am your GrammarPal teacher. How can I help you today?',
        created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      }
    ]);
  }, [user?.username]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const messageData = {
      student_id: user?.username || 'student',
      message: newMessage,
      sender: 'student',
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, messageData]);
    setNewMessage('');

    // Simulate an admin reply after 1 second for demo purposes
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        sender: 'admin',
        message: "That's a great question! Let me check that for you.",
        created_at: new Date().toISOString(),
      }]);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-[#FFF6E5] rounded-[32px] shadow-2xl overflow-hidden border-8 border-[#C89B6D]/20 flex flex-col h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Wood Texture Border Effect */}
            <div className="absolute inset-0 border-[12px] border-[#C89B6D]/10 pointer-events-none rounded-[24px]" />
            
            {/* Header */}
            <div className="p-6 flex justify-between items-center bg-white/50 border-b border-[#C89B6D]/10 relative shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pikachu/20 rounded-full flex items-center justify-center">
                  <Leaf size={24} className="text-[#A7D8F0]" />
                </div>
                <h2 className="text-2xl font-serif italic text-[#202124]">Teacher Chat</h2>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 bg-rose-500 text-white rounded-full shadow-lg hover:bg-rose-600 hover:scale-110 transition-all flex items-center justify-center z-50 border-4 border-white"
                aria-label="Close"
              >
                <X size={20} strokeWidth={3} />
              </button>
            </div>

            {/* Message List */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth bg-white/30"
            >
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4">
                  <Loader2 className="w-8 h-8 text-[#C89B6D] animate-spin" />
                  <p className="text-[#C89B6D] font-medium italic">Loading messages...</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-60">
                  <div className="w-16 h-16 bg-[#C89B6D]/10 rounded-full flex items-center justify-center">
                    <Mail size={32} className="text-[#C89B6D]" />
                  </div>
                  <p className="text-[#C89B6D] font-medium italic text-center">
                    No replies yet — ask away!<br/>
                    <span className="text-xs">Your teacher will reply here soon.</span>
                  </p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] space-y-1`}>
                      <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm font-medium ${
                        msg.sender === 'student' 
                          ? 'bg-blue-100 text-blue-900 rounded-tr-none' 
                          : 'bg-green-100 text-green-900 rounded-tl-none'
                      }`}>
                        {msg.message}
                      </div>
                      <div className={`text-[10px] font-bold uppercase tracking-wider opacity-40 px-1 ${
                        msg.sender === 'student' ? 'text-right' : 'text-left'
                      }`}>
                        {msg.sender === 'student' ? 'You' : 'Admin'} • {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/50 border-t border-[#C89B6D]/10 space-y-4 shrink-0">
              <div className="relative">
                <textarea 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type your doubt here..."
                  className="w-full h-24 p-4 bg-white rounded-2xl border-2 border-[#C89B6D]/10 focus:border-pikachu/50 outline-none transition-all resize-none font-medium text-ink placeholder:text-muted/50 text-sm"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="absolute bottom-3 right-3 p-3 bg-[#FFCC70] text-[#202124] rounded-xl shadow-md hover:bg-[#ffbd4a] transition-all disabled:opacity-50 disabled:hover:bg-[#FFCC70]"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[10px] text-center text-[#C89B6D] font-bold uppercase tracking-widest">
                Press Enter to send to Teacher
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
