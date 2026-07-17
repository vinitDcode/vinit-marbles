import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, User, Send, X, Trash2, Shield, CheckCircle } from 'lucide-react';

// Safe localStorage wrapper
const storage = {
  get: (key, defaultValue) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn('localStorage error:', e);
      return defaultValue;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('localStorage error:', e);
      return false;
    }
  }
};

// Toast Component
const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 glass-formula rounded-2xl px-6 py-4 flex items-center gap-3"
    >
      <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
      <span className="text-white font-medium">{message}</span>
    </motion.div>
  );
};

// Admin Dashboard Component
const AdminDashboard = ({ onClose }) => {
  const [leads, setLeads] = useState(storage.get('vinit_leads', []));

  const handleDelete = (id) => {
    const updatedLeads = leads.filter(lead => lead.id !== id);
    setLeads(updatedLeads);
    storage.set('vinit_leads', updatedLeads);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="glass-formula rounded-3xl w-full max-w-4xl max-h-[80vh] overflow-hidden"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 gold-gradient" />
            <h2 className="font-serif text-2xl gold-gradient">Admin Vault</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white/70" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {leads.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white/50">No leads captured yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Phone</th>
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Email</th>
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Project</th>
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-white/70 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 text-white">{lead.name}</td>
                      <td className="py-3 px-4 text-white/80">{lead.phone}</td>
                      <td className="py-3 px-4 text-white/80">{lead.email}</td>
                      <td className="py-3 px-4 text-white/80 max-w-xs truncate">{lead.project}</td>
                      <td className="py-3 px-4 text-white/60 text-sm">{new Date(lead.timestamp).toLocaleDateString()}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                        >
                          <Trash2 className="w-4 h-4 text-red-400 group-hover:text-red-300" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 glass-formula rounded-xl hover:bg-white/10 transition-colors gold-gradient font-medium"
          >
            Close Vault
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Stone Card Component
const StoneCard = ({ title, subtitle, image, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className="group relative overflow-hidden rounded-2xl aspect-[3/4] glass-formula"
  >
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-6">
      <h3 className="font-serif text-2xl gold-gradient mb-1">{title}</h3>
      <p className="text-white/70 text-sm">{subtitle}</p>
    </div>
  </motion.div>
);

// Main App Component
export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', project: '' });
  
  const clickRef = useRef([]);
  const footerRef = useRef(null);

  // Ghost trigger logic - 5 clicks in 2 seconds
  useEffect(() => {
    const handleClick = (e) => {
      if (footerRef.current && footerRef.current.contains(e.target)) {
        const now = Date.now();
        clickRef.current = clickRef.current.filter(time => now - time < 2000);
        clickRef.current.push(now);
        
        if (clickRef.current.length >= 5) {
          setShowPasscodeModal(true);
          clickRef.current = [];
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const handlePasscodeSubmit = () => {
    if (passcode === 'vm44') {
      setShowAdmin(true);
      setShowPasscodeModal(false);
      setPasscode('');
    } else {
      setPasscode('');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    const lead = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...formData
    };
    
    const existingLeads = storage.get('vinit_leads', []);
    storage.set('vinit_leads', [...existingLeads, lead]);
    
    setToast('Inquiry submitted successfully. We will contact you soon.');
    setFormData({ name: '', phone: '', email: '', project: '' });
  };

  const stones = [
    { title: 'Indian Marble', subtitle: 'Premium quality from Rajasthan', image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&h=1000&fit=crop' },
    { title: 'Black Galaxy Granite', subtitle: 'Cosmic elegance from India', image: 'https://images.unsplash.com/photo-1618219944342-824e40a13285?w=800&h=1000&fit=crop' },
    { title: 'Premium Granite', subtitle: 'Durability meets luxury', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&h=1000&fit=crop' },
    { title: 'Imported Marble', subtitle: 'Exquisite stones from Italy', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=1000&fit=crop' },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Radial Glows */}
      <div className="radial-glow w-[600px] h-[600px] bg-[#D4AF37]/10 -top-20 -left-20" />
      <div className="radial-glow w-[500px] h-[500px] bg-[#D4AF37]/8 blur-3xl bottom-0 right-0" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="font-serif text-[20vw] gold-gradient opacity-[0.02] tracking-widest">VINIT</span>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <span className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase">Serving for Decades</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl gold-gradient mb-6"
          >
            Vinit Marbles
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Crafting spaces with the finest selection of luxury stones and granites
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 glass-formula rounded-full gold-gradient font-medium hover:bg-white/10 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
            >
              <Send className="w-4 h-4" />
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      {/* Editorial Stone Grid */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl gold-gradient mb-4">Our Collection</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Discover our curated selection of premium stones</p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stones.map((stone, index) => (
              <StoneCard key={stone.title} {...stone} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="contact" className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl gold-gradient mb-4">Visit Us</h2>
            <p className="text-white/70">Experience luxury in person</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-formula rounded-3xl p-8"
            >
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" />
                <div>
                  <h3 className="font-serif text-xl gold-gradient mb-2">Our Location</h3>
                  <p className="text-white/80 leading-relaxed">
                    Plot No. 44 A, Tikri Khurd Village,<br />
                    Narela, New Delhi, Delhi, 110036
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Contacts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-formula rounded-3xl p-8"
            >
              <h3 className="font-serif text-xl gold-gradient mb-6">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-white/70" />
                    <span className="text-white">Daryao Singh</span>
                  </div>
                  <a
                    href="tel:+919999346066"
                    className="glass-formula px-4 py-2 rounded-xl text-sm gold-gradient hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    +91 9999346066
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-white/70" />
                    <span className="text-white">Ajay Khatri</span>
                  </div>
                  <a
                    href="tel:+919910241386"
                    className="glass-formula px-4 py-2 rounded-xl text-sm gold-gradient hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    +91 9910241386
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-formula rounded-3xl p-8 md:p-12 max-w-3xl mx-auto"
          >
            <h3 className="font-serif text-3xl gold-gradient text-center mb-8">Luxury Inquiry</h3>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <div className="relative">
                <textarea
                  placeholder="Project Details"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 glass-formula rounded-xl gold-gradient font-medium hover:bg-white/10 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© 2026 Vinit Marbles. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">Privacy</a>
            <a href="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">Terms</a>
          </div>
        </div>
      </footer>

      {/* Passcode Modal */}
      <AnimatePresence>
        {showPasscodeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-formula rounded-3xl p-8 w-full max-w-md"
            >
              <div className="text-center mb-6">
                <Shield className="w-12 h-12 gold-gradient mx-auto mb-4" />
                <h3 className="font-serif text-2xl gold-gradient">Admin Access</h3>
                <p className="text-white/60 mt-2">Enter passcode to continue</p>
              </div>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handlePasscodeSubmit()}
                placeholder="Passcode"
                autoFocus
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white text-center placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => { setShowPasscodeModal(false); setPasscode(''); }}
                  className="flex-1 py-3 glass-formula rounded-xl text-white/70 hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePasscodeSubmit}
                  className="flex-1 py-3 glass-formula rounded-xl gold-gradient font-medium hover:bg-white/10 transition-colors"
                >
                  Unlock
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Dashboard */}
      <AnimatePresence>
        {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
