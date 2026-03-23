import { useState, FormEvent } from 'react';
import ScrollRevealWrapper from './ScrollRevealWrapper';
import { TECH_EVENTS, NON_TECH_EVENTS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Ticket, Upload, CheckCircle2, AlertTriangle, Smartphone } from 'lucide-react';

export default function RegistrationSection() {
  const [eventType, setEventType] = useState<'tech' | 'non-tech'>('non-tech');
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    rollNumber: '',
    college: '',
    department: '',
    year: '',
    selectedEvents: [] as string[],
    teamName: '',
    membersCount: '1',
    preferredGame: '',
    paymentMethod: 'gpay',
    upiId: ''
  });

  const eventsList = eventType === 'tech' ? TECH_EVENTS : NON_TECH_EVENTS;
  const pricePerEvent = eventType === 'tech' ? 100 : 50;
  const totalPayable = formData.selectedEvents.length * pricePerEvent * parseInt(formData.membersCount || '1');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.email && formData.phone && formData.selectedEvents.length > 0 && formData.upiId) {
      setIsSuccess(true);
    } else {
      alert("Please fill in all required fields and select at least one event.");
    }
  };

  const handleChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleEvent = (eventId: string) => {
    setFormData(prev => {
      const isSelected = prev.selectedEvents.includes(eventId);
      if (isSelected) {
        return { ...prev, selectedEvents: prev.selectedEvents.filter(id => id !== eventId) };
      } else {
        return { ...prev, selectedEvents: [...prev.selectedEvents, eventId] };
      }
    });
  };

  if (isSuccess) {
    return (
      <section className="py-[100px] px-5 bg-transparent text-text-dark min-h-screen flex items-center justify-center" id="register">
        <div className="bg-cream-dark/60 backdrop-blur-md border border-border p-10 rounded-2xl max-w-md w-full text-center shadow-xl">
          <CheckCircle2 className="w-20 h-20 text-orange mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Registration Successful!</h2>
          <p className="text-text-light mb-8">Your details have been recorded. We will verify your payment and send a confirmation email shortly.</p>
          <button 
            onClick={() => { setIsSuccess(false); setFormData({...formData, selectedEvents: [], upiId: ''}); }}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-orange to-coral text-white font-bold shadow-md hover:shadow-lg transition-all"
          >
            Register Another
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-[100px] px-5 bg-transparent text-text-dark font-sans" id="register">
      <div className="max-w-[800px] mx-auto">
        
        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-cream-dark/60 backdrop-blur-md p-1.5 rounded-xl border border-border inline-flex shadow-sm">
            <button 
              onClick={() => { setEventType('tech'); setFormData(p => ({...p, selectedEvents: []})); }}
              className={cn("px-8 py-3 rounded-lg font-medium transition-all", eventType === 'tech' ? "bg-orange text-white shadow-sm" : "text-text-light hover:text-text-dark")}
            >
              Technical Events
            </button>
            <button 
              onClick={() => { setEventType('non-tech'); setFormData(p => ({...p, selectedEvents: []})); }}
              className={cn("px-8 py-3 rounded-lg font-medium transition-all", eventType === 'non-tech' ? "bg-orange text-white shadow-sm" : "text-text-light hover:text-text-dark")}
            >
              Non-Technical Events
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 text-xs font-bold tracking-wider text-orange bg-orange/10 border border-orange/20 rounded-full uppercase">
              {eventType === 'tech' ? 'Technical Events' : 'Non-Technical Events'}
            </span>
            <span className="px-3 py-1 text-xs font-bold tracking-wider text-cyan bg-cyan/10 border border-cyan/20 rounded-full uppercase">
              April 11-12, 2025
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-text-dark mb-4 tracking-tight">
            {eventType === 'tech' ? 'Technical' : 'Non-Technical'}<br/>Registration
          </h2>
          <p className="text-text-light text-lg">
            Sign up for {eventType === 'tech' ? 'technical' : 'fun'} events. ₹{pricePerEvent} per {eventType === 'tech' ? 'team' : 'head'} per event. Spot registration also available at the venue!
          </p>
        </div>

        {/* Spot Registration Banner */}
        <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 flex items-start gap-4 mb-10">
          <Ticket className="text-orange shrink-0 mt-1" size={24} />
          <div>
            <h4 className="text-orange font-bold mb-1">Spot Registration Available</h4>
            <p className="text-sm text-orange/80">Walk in on April 11-12 to register at the venue. Limited spots!</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Section 1: Personal Info */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">1</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Personal Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Full Name <span className="text-orange">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.fullName}
                  onChange={e => handleChange('fullName', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Email <span className="text-orange">*</span></label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => handleChange('email', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Phone <span className="text-orange">*</span></label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={e => handleChange('phone', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Roll Number <span className="text-orange">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.rollNumber}
                  onChange={e => handleChange('rollNumber', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="e.g. 22A1001"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Academic Details */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">2</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Academic Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">College / Institution <span className="text-orange">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.college}
                  onChange={e => handleChange('college', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="Enter your college name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Department <span className="text-orange">*</span></label>
                <select 
                  required
                  value={formData.department}
                  onChange={e => handleChange('department', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all appearance-none"
                >
                  <option value="" disabled>Select dept.</option>
                  <option value="CSE">CSE</option>
                  <option value="AI&DS">AI&DS</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Year <span className="text-orange">*</span></label>
                <select 
                  required
                  value={formData.year}
                  onChange={e => handleChange('year', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all appearance-none"
                >
                  <option value="" disabled>Select year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Select Events */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">3</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Select Events · ₹{pricePerEvent} PER {eventType === 'tech' ? 'TEAM' : 'HEAD'}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {eventsList.map(event => {
                const isSelected = formData.selectedEvents.includes(event.id);
                return (
                  <div 
                    key={event.id}
                    onClick={() => toggleEvent(event.id)}
                    className={cn(
                      "p-5 rounded-xl border cursor-pointer transition-all flex flex-col h-full",
                      isSelected ? "bg-orange/10 border-orange shadow-sm" : "bg-cream-dark/80 border-border hover:border-orange/50"
                    )}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-2xl">{event.icon}</span>
                      <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center", isSelected ? "border-orange bg-orange" : "border-border")}>
                        {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                    <h4 className="text-text-dark font-bold mb-1">{event.title}</h4>
                    <p className="text-xs text-text-light uppercase tracking-wider mb-4 flex-1">{event.desc.substring(0, 60)}...</p>
                    <div className="text-orange font-bold text-sm">₹{pricePerEvent}/{eventType === 'tech' ? 'TEAM' : 'HEAD'}</div>
                  </div>
                );
              })}
            </div>

            <div className="bg-cream-dark/80 border border-border rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-sm font-bold tracking-widest text-text-light uppercase">Total Payable</span>
              <div className="flex flex-col items-end">
                <span className="text-3xl font-black text-orange">₹{totalPayable}</span>
                <span className="text-xs text-text-light/70 mt-1">= {formData.selectedEvents.length} events × {formData.membersCount} members × ₹{pricePerEvent}</span>
              </div>
            </div>
          </div>

          {/* Section 4: Team Details */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">4</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Team Details</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Team Name <span className="text-orange">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.teamName}
                  onChange={e => handleChange('teamName', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="Enter your team name"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Number of Members <span className="text-orange">*</span></label>
                <div className="grid grid-cols-4 gap-3">
                  {['1', '2', '3', '4'].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleChange('membersCount', num)}
                      className={cn(
                        "py-3 rounded-lg font-bold transition-all border",
                        formData.membersCount === num ? "bg-orange/20 border-orange text-orange shadow-sm" : "bg-cream-dark/80 border-border text-text-light hover:border-orange/50"
                      )}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Additional Details */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">5</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Additional Details</h3>
            </div>
            
            <div className="space-y-6">
              {eventType === 'non-tech' && formData.selectedEvents.some(id => ['bgmi', 'freefire', 'ludo'].includes(id)) && (
                <div>
                  <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Preferred Game (If Applicable)</label>
                  <select 
                    value={formData.preferredGame}
                    onChange={e => handleChange('preferredGame', e.target.value)}
                    className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all appearance-none"
                  >
                    <option value="">Select a game</option>
                    <option value="bgmi">BGMI</option>
                    <option value="freefire">FreeFire</option>
                    <option value="ludo">Ludo</option>
                  </select>
                </div>
              )}

              {eventType === 'non-tech' && formData.selectedEvents.includes('food-without-fire') && (
                <div className="bg-coral/10 border border-coral/30 rounded-xl p-5 flex items-start gap-4">
                  <AlertTriangle className="text-coral shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-coral/90 leading-relaxed">
                    <strong className="text-coral font-bold">Food Without Fire participants:</strong> Bring your own ingredients and all required materials. No equipment provided at venue. <strong className="text-coral font-bold">Fire is strictly prohibited.</strong>
                  </p>
                </div>
              )}
              
              {/* Fallback if no additional details are needed based on selection */}
              {!(eventType === 'non-tech' && formData.selectedEvents.some(id => ['bgmi', 'freefire', 'ludo', 'food-without-fire'].includes(id))) && (
                <p className="text-sm text-text-light/70 italic">No additional details required for the selected events.</p>
              )}
            </div>
          </div>

          {/* Section 6: Payment */}
          <div className="bg-cream-dark/60 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center font-bold text-sm shrink-0">6</div>
              <h3 className="text-sm font-bold tracking-widest text-text-light uppercase">Payment</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div 
                onClick={() => handleChange('paymentMethod', 'gpay')}
                className={cn(
                  "p-5 rounded-xl border cursor-pointer transition-all flex items-center gap-4",
                  formData.paymentMethod === 'gpay' ? "bg-orange/10 border-orange shadow-sm" : "bg-cream-dark/80 border-border hover:border-orange/50"
                )}
              >
                <div className="w-10 h-10 bg-cream-dark rounded-lg flex items-center justify-center p-2 shadow-sm border border-border">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-text-dark font-bold text-sm">Google Pay</h4>
                  <p className="text-xs text-text-light/70">Pay via GPay to organizer's UPI ID</p>
                </div>
              </div>
              <div 
                onClick={() => handleChange('paymentMethod', 'phonepe')}
                className={cn(
                  "p-5 rounded-xl border cursor-pointer transition-all flex items-center gap-4",
                  formData.paymentMethod === 'phonepe' ? "bg-orange/10 border-orange shadow-sm" : "bg-cream-dark/80 border-border hover:border-orange/50"
                )}
              >
                <div className="w-10 h-10 bg-cream-dark rounded-lg flex items-center justify-center p-1 shadow-sm border border-border">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/71/PhonePe_Logo.svg" alt="PhonePe" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-text-dark font-bold text-sm">PhonePe</h4>
                  <p className="text-xs text-text-light/70">Pay via PhonePe to organizer's UPI ID</p>
                </div>
              </div>
            </div>

            <div className="bg-orange/10 border border-orange/30 rounded-lg p-4 mb-8">
              <p className="text-sm text-orange text-center font-medium">
                ⚠️ Total = ₹{pricePerEvent} × members × events. Pay first, then upload screenshot — mandatory at venue.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">UPI Transaction ID <span className="text-orange">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.upiId}
                  onChange={e => handleChange('upiId', e.target.value)}
                  className="w-full bg-cream-dark/80 border border-border rounded-lg p-4 text-text-dark focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all"
                  placeholder="e.g. 407812345678"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-light/70 mb-2 uppercase tracking-wider">Payment Screenshot <span className="text-orange">*</span></label>
                <div className="relative w-full border-2 border-dashed border-border rounded-xl p-10 flex flex-col items-center justify-center bg-cream-dark/80 hover:border-orange/50 hover:bg-orange/5 transition-all cursor-pointer group">
                  <input 
                    type="file" 
                    accept="image/jpeg, image/png, image/webp"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    required
                  />
                  <div className="w-12 h-12 bg-cream-dark rounded-full flex items-center justify-center mb-4 group-hover:bg-orange/20 transition-colors shadow-sm border border-border">
                    <Upload className="text-text-light group-hover:text-orange" size={20} />
                  </div>
                  <p className="text-sm text-text-light mb-1 font-medium">Tap to upload payment screenshot</p>
                  <p className="text-xs text-text-light/60">JPG, PNG or WEBP · Max 5MB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full py-5 rounded-xl bg-gradient-to-r from-orange via-amber to-orange bg-[length:200%_auto] text-white font-black text-lg uppercase tracking-widest shadow-[0_0_40px_rgba(232,98,10,0.3)] hover:shadow-[0_0_60px_rgba(232,98,10,0.5)] transition-all hover:-translate-y-1 hover:bg-[position:right_center]"
          >
            Submit {eventType === 'tech' ? 'Technical' : 'Non-Technical'} Registration
          </button>

        </form>
      </div>
    </section>
  );
}
