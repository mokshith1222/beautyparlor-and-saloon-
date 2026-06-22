"use client";

import { useState } from "react";
import { Check, ChevronRight, ArrowLeft, Calendar as CalendarIcon, Clock as ClockIcon, User, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock Data
const categories = [
  { id: "cut", name: "Haircuts & Styling" },
  { id: "color", name: "Color & Highlights" },
  { id: "skin", name: "Skin Care & Facials" },
];

const services = {
  cut: [
    { id: "hc-w", name: "Women's Haircut", duration: "60 min", price: "from $75" },
    { id: "hc-m", name: "Men's Haircut", duration: "45 min", price: "from $45" },
    { id: "bo", name: "Signature Blowout", duration: "45 min", price: "from $55" },
  ],
  color: [
    { id: "col-rt", name: "Root Touch-Up", duration: "90 min", price: "from $95" },
    { id: "col-bal", name: "Custom Balayage", duration: "180 min", price: "from $210" },
    { id: "col-fh", name: "Full Highlight", duration: "150 min", price: "from $185" },
  ],
  skin: [
    { id: "sk-fac", name: "Signature Custom Facial", duration: "60 min", price: "$135" },
    { id: "sk-peel", name: "Chemical Peel", duration: "45 min", price: "from $150" },
  ],
};

const stylists = [
  { id: "any", name: "Any Available Provider", role: "First Available" },
  { id: "sophia", name: "Sophia M.", role: "Master Stylist" },
  { id: "emma", name: "Emma W.", role: "Senior Colorist" },
  { id: "olivia", name: "Olivia B.", role: "Stylist" },
  { id: "ava", name: "Ava T.", role: "Lead Esthetician" },
];

const dates = ["Today", "Tomorrow", "Wed, Jun 24", "Thu, Jun 25", "Fri, Jun 26"];
const timeSlots = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>("cut");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedStylist, setSelectedStylist] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", phone: "", notes: "" });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const renderProgress = () => {
    return (
      <div className="booking-progress">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className={`progress-step ${step >= s ? "active" : ""}`}>
            <div className="step-number">{step > s ? <Check size={14} /> : s}</div>
            <span className="step-label">
              {s === 1 ? "Service" : s === 2 ? "Provider" : s === 3 ? "Date & Time" : "Details"}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="booking-container">
      {step < 5 && renderProgress()}

      <div className="booking-card">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="step-header">
                <h2>Select a Service</h2>
                <p>Choose the category and specific service you'd like to book.</p>
              </div>

              <div className="category-tabs">
                {categories.map((cat) => (
                  <button 
                    key={cat.id} 
                    className={`tab-btn ${selectedCategory === cat.id ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="service-list">
                {services[selectedCategory as keyof typeof services].map((srv) => (
                  <div 
                    key={srv.id} 
                    className={`service-option ${selectedService?.id === srv.id ? "selected" : ""}`}
                    onClick={() => setSelectedService(srv)}
                  >
                    <div className="service-info">
                      <h4>{srv.name}</h4>
                      <span className="service-meta">{srv.duration} • {srv.price}</span>
                    </div>
                    <div className="radio-circle">
                      {selectedService?.id === srv.id && <div className="radio-inner" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="step-actions">
                <button 
                  className="btn-primary full-width" 
                  disabled={!selectedService} 
                  onClick={nextStep}
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button className="back-btn" onClick={prevStep}><ArrowLeft size={16} /> Back</button>
              <div className="step-header mt-4">
                <h2>Select a Provider</h2>
                <p>Who would you like to book with for your {selectedService?.name}?</p>
              </div>

              <div className="stylist-list">
                {stylists.map((st) => (
                  <div 
                    key={st.id} 
                    className={`stylist-option ${selectedStylist?.id === st.id ? "selected" : ""}`}
                    onClick={() => setSelectedStylist(st)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="stylist-avatar">
                        {st.id === "any" ? <Star size={20} /> : <User size={20} />}
                      </div>
                      <div>
                        <h4>{st.name}</h4>
                        <span className="stylist-role">{st.role}</span>
                      </div>
                    </div>
                    <div className="radio-circle">
                      {selectedStylist?.id === st.id && <div className="radio-inner" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="step-actions mt-6">
                <button 
                  className="btn-primary full-width" 
                  disabled={!selectedStylist} 
                  onClick={nextStep}
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button className="back-btn" onClick={prevStep}><ArrowLeft size={16} /> Back</button>
              <div className="step-header mt-4">
                <h2>Select Date & Time</h2>
                <p>Showing availability for {selectedStylist?.name}.</p>
              </div>

              <div className="date-selector">
                {dates.map((d) => (
                  <button 
                    key={d} 
                    className={`date-btn ${selectedDate === d ? "selected" : ""}`}
                    onClick={() => { setSelectedDate(d); setSelectedTime(null); }}
                  >
                    <CalendarIcon size={16} />
                    <span>{d}</span>
                  </button>
                ))}
              </div>

              {selectedDate && (
                <div className="time-selector mt-6">
                  <h4 className="mb-3 font-semibold">Available Times</h4>
                  <div className="time-grid">
                    {timeSlots.map((t) => (
                      <button 
                        key={t} 
                        className={`time-btn ${selectedTime === t ? "selected" : ""}`}
                        onClick={() => setSelectedTime(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="step-actions mt-6">
                <button 
                  className="btn-primary full-width" 
                  disabled={!selectedDate || !selectedTime} 
                  onClick={nextStep}
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button className="back-btn" onClick={prevStep}><ArrowLeft size={16} /> Back</button>
              <div className="step-header mt-4">
                <h2>Your Details</h2>
                <p>Please enter your information to secure this appointment.</p>
              </div>

              <div className="appointment-summary mb-6">
                <div className="summary-row">
                  <span className="label">Service:</span>
                  <span className="value">{selectedService?.name} ({selectedService?.duration})</span>
                </div>
                <div className="summary-row">
                  <span className="label">Provider:</span>
                  <span className="value">{selectedStylist?.name}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Date:</span>
                  <span className="value">{selectedDate} at {selectedTime}</span>
                </div>
              </div>

              <form className="booking-form" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input type="text" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input type="text" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Appointment Notes (Optional)</label>
                  <textarea rows={2} value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} placeholder="Any specific requests or previous hair history?"></textarea>
                </div>
                
                <div className="policy-agreement mt-4">
                  <label className="checkbox-label">
                    <input type="checkbox" required />
                    <span className="text-sm text-muted">I agree to the 24-hour cancellation policy. Cancellations within 24 hours may be subject to a 50% fee.</span>
                  </label>
                </div>

                <div className="step-actions mt-6">
                  <button type="submit" className="btn-primary full-width">
                    Confirm Appointment
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="success-state text-center py-8">
              <div className="success-icon mb-4 mx-auto">
                <Check size={40} className="text-primary" />
              </div>
              <h2 className="mb-2">Appointment Confirmed!</h2>
              <p className="text-muted mb-6 max-w-md mx-auto">
                Thank you, {formData.firstName}. Your appointment for a {selectedService?.name} with {selectedStylist?.name} on {selectedDate} at {selectedTime} is confirmed. We've sent the details to {formData.email}.
              </p>
              
              <div className="confirmation-box bg-section p-6 rounded-md text-left max-w-sm mx-auto mb-8">
                <p className="mb-2"><strong>Location:</strong><br/>123 Local Ave, Ste 100, Dallas TX</p>
                <p><strong>Need to cancel?</strong><br/>Please call (214) 555-8472 at least 24 hours in advance.</p>
              </div>

              <button className="btn-outline" onClick={() => window.location.href = '/'}>
                Return to Home
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .booking-container {
          max-width: 600px;
          margin: 0 auto;
        }

        /* Progress Steps */
        .booking-progress {
          display: flex;
          justify-content: space-between;
          margin-bottom: 2rem;
          position: relative;
        }
        .booking-progress::before {
          content: '';
          position: absolute;
          top: 15px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--border-color);
          z-index: 1;
        }
        .progress-step {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          background: var(--background);
          padding: 0 10px;
        }
        .step-number {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--background);
          border: 2px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
        }
        .step-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .progress-step.active .step-number {
          border-color: var(--primary);
          background: var(--primary);
          color: #fff;
        }
        .progress-step.active .step-label {
          color: var(--text-primary);
        }

        /* Card Container */
        .booking-card {
          background: var(--background);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
        }

        .step-header { margin-bottom: 2rem; }
        .step-header h2 { font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 0.25rem; font-family: var(--font-playfair), serif; font-weight: 400; }
        .step-header p { color: var(--text-muted); font-size: 0.95rem; }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
        }
        .back-btn:hover { color: var(--text-primary); }

        /* Step 1: Categories & Services */
        .category-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
          overflow-x: auto;
        }
        .tab-btn {
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-muted);
          white-space: nowrap;
          border: 1px solid transparent;
        }
        .tab-btn.active {
          background: rgba(179, 139, 89, 0.1);
          color: var(--primary);
          border-color: rgba(179, 139, 89, 0.2);
        }

        .service-option, .stylist-option {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          margin-bottom: 1rem;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }
        .service-option:hover, .stylist-option:hover { border-color: #ccc; }
        .service-option.selected, .stylist-option.selected {
          border-color: var(--primary);
          background: rgba(179, 139, 89, 0.03);
        }
        .service-info h4, .stylist-option h4 { font-size: 1.05rem; font-family: var(--font-inter), sans-serif; font-weight: 600; margin-bottom: 0.25rem; }
        .service-meta, .stylist-role { font-size: 0.85rem; color: var(--text-muted); }

        .radio-circle {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .selected .radio-circle { border-color: var(--primary-gold); }
        .radio-inner {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--primary);
        }

        .stylist-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--section-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        /* Step 3: Date & Time */
        .date-selector {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }
        .date-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-weight: 500;
          color: var(--text-primary);
        }
        .date-btn.selected {
          border-color: var(--primary);
          background: rgba(179, 139, 89, 0.03);
        }
        .time-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .time-btn {
          padding: 0.75rem;
          text-align: center;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 500;
        }
        .time-btn.selected {
          background: var(--primary);
          color: #fff;
          border-color: var(--primary);
        }

        /* Step 4: Details */
        .appointment-summary {
          background: var(--section-bg);
          padding: 1.5rem;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }
        .summary-row .label { color: var(--text-muted); }
        .summary-row .value { font-weight: 600; color: var(--text-primary); }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }
        .form-group label {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-muted);
        }
        .form-group input, .form-group textarea {
          padding: 0.75rem 1rem;
          border: 1px solid var(--border-color);
          border-radius: 4px;
          font-family: var(--font-inter), sans-serif;
          font-size: 1rem;
          background: var(--background);
          color: var(--text-primary);
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
        }
        
        .checkbox-label {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          cursor: pointer;
        }
        .checkbox-label input { margin-top: 0.25rem; }

        .full-width {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .btn-primary:disabled {
          background: #ccc;
          cursor: not-allowed;
          box-shadow: none;
          transform: none;
        }

        /* Success */
        .success-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(179, 139, 89, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .confirmation-box p { font-size: 0.95rem; line-height: 1.5; color: var(--text-primary); }
        
        /* Utils */
        .mt-4 { margin-top: 1rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .gap-3 { gap: 0.75rem; }
        .text-muted { color: var(--text-muted); }
        .text-sm { font-size: 0.875rem; }
        .font-semibold { font-weight: 600; }
        .text-center { text-align: center; }
        .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .max-w-md { max-width: 28rem; }
        .max-w-sm { max-width: 24rem; }
        .bg-section { background: var(--section-bg); }
        .p-6 { padding: 1.5rem; }
        .rounded-md { border-radius: 6px; }
        .text-left { text-align: left; }

        @media (max-width: 576px) {
          .booking-card { padding: 1.5rem; }
          .time-grid { grid-template-columns: repeat(2, 1fr); }
          .form-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>
    </div>
  );
}
