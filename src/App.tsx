/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Globe, 
  CreditCard, 
  FileCheck, 
  Car, 
  ChevronDown, 
  Mail, 
  Phone, 
  MessageCircle,
  AlertCircle,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface FormData {
  licensePlate: string;
  vin: string;
  securityCodePart1: string;
  plateCode1: string;
  plateCode2: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  gdprConsent: boolean;
}

const initialFormData: FormData = {
  licensePlate: '',
  vin: '',
  securityCodePart1: '',
  plateCode1: '',
  plateCode2: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  gdprConsent: false,
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-gov py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-gov-red flex items-center justify-center rounded-lg shadow-lg">
            <Car className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg leading-none tracking-tight text-gov-text">Kfz Abmeldung</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gov-red leading-none mt-0.5">Online Portal</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium hover:text-gov-red transition-colors">How It Works</button>
          <button onClick={() => scrollToSection('faq')} className="text-sm font-medium hover:text-gov-red transition-colors">FAQ</button>
          <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-gov-red transition-colors">Contact</button>
          <button 
            onClick={() => scrollToSection('start')}
            className="bg-gov-red text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-gov hover:bg-gov-red-hover transition-all transform hover:scale-105"
          >
            Start Deregistration
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gov-border overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              <button onClick={() => scrollToSection('how-it-works')} className="text-left py-2 font-medium">How It Works</button>
              <button onClick={() => scrollToSection('faq')} className="text-left py-2 font-medium">FAQ</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 font-medium">Contact</button>
              <button 
                onClick={() => scrollToSection('start')}
                className="bg-gov-red text-white w-full py-3 rounded-xl font-bold"
              >
                Start Deregistration
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gov-bg">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gov-red/5 -skew-x-12 transform translate-x-1/4 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-gov-red/10 text-gov-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" />
Official German Service
            </div>
            <h1 className="text-5xl md:text-7xl mb-6 leading-[1.1]">
              Deregister Your <br />
              <span className="text-gov-red">Vehicle Online</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Fast, simple, and available throughout Germany. No appointment required. Complete the process in minutes from your home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button 
                onClick={() => document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gov-red text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl hover:bg-gov-red-hover transition-all flex items-center justify-center gap-2 group"
              >
                Start Vehicle Deregistration
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-gov-text border border-gov-border px-8 py-4 rounded-2xl text-lg font-bold shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center"
              >
                How It Works
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Secure SSL', icon: ShieldCheck },
                { label: 'GDPR Compliant', icon: CheckCircle2 },
                { label: 'Nationwide', icon: Globe },
                { label: 'Fast Process', icon: Clock }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <item.icon className="w-4 h-4 text-gov-red" />
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gov-border relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Federal Administration | DE</div>
              </div>
              
              <div className="space-y-6">
                <div className="h-12 bg-gov-bg rounded-xl flex items-center px-4 w-2/3 animate-pulse" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-gov-bg rounded-2xl animate-pulse" />
                  <div className="h-24 bg-gov-bg rounded-2xl animate-pulse" />
                </div>
                <div className="h-32 bg-gov-red/5 border-2 border-dashed border-gov-red/20 rounded-3xl flex items-center justify-center">
                  <Car className="w-12 h-12 text-gov-red/20" />
                </div>
              </div>
            </div>
            {/* Floating Badges */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gov-border z-20 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CreditCard className="text-green-600 w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase">One-time Fee</div>
                <div className="text-xl font-bold">€29.95</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const items = [
    { title: "No appointment required", desc: "Skip the queues at the local Zulassungsstelle.", icon: Clock },
    { title: "Available Germany-wide", desc: "Our service works for all regions and states.", icon: Globe },
    { title: "Fast & simple process", desc: "Optimized workflow designed for speed.", icon: CheckCircle2 },
    { title: "Fully online in minutes", desc: "No need to mail documents or visit officials.", icon: ShieldCheck },
    { title: "Professional handling", desc: "Expert processing of your deregistration request.", icon: FileCheck },
    { title: "Secure data transmission", desc: "End-to-end encryption for all your information.", icon: ShieldCheck },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">Why choose our online service?</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We provide the most streamlined digital interface for German vehicle administration.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl border border-gov-border hover:border-gov-red/30 transition-all hover:shadow-lg group"
            >
              <div className="w-14 h-14 bg-gov-bg rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gov-red/10 transition-colors">
                <item.icon className="w-7 h-7 text-gov-red" />
              </div>
              <h3 className="text-xl mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="py-24 bg-gov-bg overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl mb-12">Simple, Transparent Pricing</h2>
        <div className="max-w-md mx-auto">
          <div className="bg-white p-2 rounded-[40px] shadow-2xl border border-gov-border">
            <div className="bg-gov-red rounded-[32px] p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-2xl" />
              <div className="text-sm font-bold uppercase tracking-widest mb-4 opacity-80">Full Service Package</div>
              <div className="text-6xl font-bold mb-4">€29.95</div>
              <div className="text-sm opacity-90 mb-8 font-medium">All-inclusive vehicle deregistration</div>
              
              <ul className="space-y-4 mb-10 text-left">
                {['Official Processing included', 'Nationwide digital service', 'Secure data handling', 'No hidden fees'].map((t, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-white/50" />
                    {t}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-white text-gov-red py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-colors shadow-lg"
              >
                Start Now
              </button>
            </div>
            <div className="p-6 text-xs text-gray-400 font-medium tracking-wide">
              Official governmental fees and processing costs included.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const DeregistrationWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const totalSteps = 7;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));
    setIsSubmitting(false);
    setIsFinished(true);
  };

  if (isFinished) {
    return (
      <div className="bg-white p-12 md:p-16 rounded-[40px] shadow-2xl border border-gov-border text-center max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="text-green-600 w-12 h-12" />
        </div>
        <h2 className="text-3xl mb-4">Request Submitted Successfully!</h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Your vehicle deregistration request has been received. We will process it within 24 hours. A confirmation email has been sent to <strong>{formData.email}</strong>.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-gov-red text-white px-8 py-4 rounded-xl font-bold"
        >
          Return to Homepage
        </button>
      </div>
    );
  }

  const StepIndicator = () => (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-bold text-gov-red uppercase tracking-widest">Step {step} of {totalSteps}</span>
        <span className="text-xs font-bold text-gray-400">{Math.round((step / totalSteps) * 100)}% Complete</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-gov-red"
          initial={{ width: 0 }}
          animate={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );

  const FormField = ({ label, name, placeholder, type = "text", helper }: { label: string, name: keyof FormData, placeholder?: string, type?: string, helper?: string }) => (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-gray-700">{label}</label>
      <input 
        type={type}
        name={name}
        placeholder={placeholder}
        value={formData[name] as string}
        onChange={handleInputChange}
        className="w-full px-5 py-4 bg-gov-bg border border-gov-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gov-red/20 focus:border-gov-red transition-all font-medium"
      />
      {helper && <p className="text-[11px] text-gray-400 font-medium">{helper}</p>}
    </div>
  );

  return (
    <div id="start" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-gov-border relative overflow-hidden">
          <StepIndicator />
          
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="min-h-[300px]"
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">License Plate</h3>
                    <p className="text-gray-500 text-sm mb-6">Enter your vehicle's current license plate number.</p>
                    <FormField label="License Plate Number" name="licensePlate" placeholder="e.g. B-AB 1234" />
                    <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-100 flex gap-4">
                      <AlertCircle className="text-yellow-600 w-5 h-5 shrink-0" />
                      <p className="text-xs text-yellow-800 leading-relaxed">Please ensure the format is correct (e.g., M-XY 123). Incorrect data can lead to delays in processing.</p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">Vehicle ID Number (VIN)</h3>
                    <p className="text-gray-500 text-sm mb-6">Enter the 17-character vehicle identification number.</p>
                    <FormField label="VIN / Chassis Number" name="vin" placeholder="17-character VIN" helper="You can find this in your registration certificate or behind the windshield." />
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">Registration Certificate Code</h3>
                    <p className="text-gray-500 text-sm mb-6">Security code from Part I of your registration certificate.</p>
                    <FormField label="Security Code" name="securityCodePart1" placeholder="Enter code" />
                    <div className="bg-gov-bg aspect-video rounded-2xl flex items-center justify-center border-2 border-dashed border-gov-border">
                      <p className="text-xs text-gray-400 font-bold p-10 text-center uppercase tracking-widest">Image Hint: Registration Certificate Part I</p>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">License Plate Security Code 1</h3>
                    <p className="text-gray-500 text-sm mb-6">Security code from the first license plate seal.</p>
                    <FormField label="Plate Code 1" name="plateCode1" placeholder="First security code" />
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">License Plate Security Code 2</h3>
                    <p className="text-gray-500 text-sm mb-6">Security code from the second license plate seal.</p>
                    <FormField label="Plate Code 2" name="plateCode2" placeholder="Second security code" />
                  </div>
                )}

                {step === 6 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl mb-2">Contact Information</h3>
                    <p className="text-gray-500 text-sm mb-6">Where should we send the confirmation?</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField label="First Name" name="firstName" placeholder="Max" />
                      <FormField label="Last Name" name="lastName" placeholder="Mustermann" />
                    </div>
                    <FormField label="Email Address" name="email" type="email" placeholder="max@example.de" />
                    <FormField label="Phone Number" name="phone" type="tel" placeholder="+49 123 456789" />
                    <FormField label="Full Address (Optional)" name="address" placeholder="Street name, Number, City, ZIP" />
                  </div>
                )}

                {step === 7 && (
                  <div className="space-y-8">
                    <h3 className="text-2xl mb-4">Summary & Review</h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm bg-gov-bg p-8 rounded-3xl border border-gov-border">
                      <div>
                        <p className="text-gray-400 mb-1">License Plate</p>
                        <p className="font-bold">{formData.licensePlate || '—'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">VIN</p>
                        <p className="font-bold">{formData.vin || '—'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Email</p>
                        <p className="font-bold">{formData.email || '—'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Phone</p>
                        <p className="font-bold">{formData.phone || '—'}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="pt-1">
                          <input 
                            type="checkbox" 
                            name="gdprConsent" 
                            checked={formData.gdprConsent}
                            onChange={handleInputChange}
                            className="w-5 h-5 accent-gov-red rounded border-gray-300 transition-all"
                          />
                        </div>
                        <span className="text-xs text-gray-500 leading-relaxed font-medium">
                          I agree to the processing of my personal data for vehicle deregistration according to the <a href="#" className="text-gov-red underline">Privacy Policy</a> and <a href="#" className="text-gov-red underline">GDPR regulations</a>.
                        </span>
                      </label>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-between gap-4 border-t border-gov-border pt-8">
              {step > 1 ? (
                <button 
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-gov-text transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" /> Back
                </button>
              ) : <div />}

              {step < totalSteps ? (
                <button 
                  type="button"
                  onClick={nextStep}
                  className="bg-gov-red text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-gov-red-hover transition-all flex items-center gap-2 group"
                >
                  Continue 
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button 
                  type="submit"
                  disabled={!formData.gdprConsent || isSubmitting}
                  className={`bg-gov-red text-white px-10 py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${(!formData.gdprConsent || isSubmitting) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gov-red-hover hover:scale-105'}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : 'Submit Request'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "How does online vehicle deregistration work?", a: "The process is fully digital. You provide the license plate number, VIN, and security codes from your documents and plates. We handle the official communication with the authorities." },
    { q: "Which information is required?", a: "You need your vehicle license plate, the 17-digit VIN, the security code from the registration certificate (Part I), and the two security codes from your license plate seals." },
    { q: "How long does processing take?", a: "Usually, deregistration requests are processed within 24 hours during working days. You will receive a digital confirmation as soon as it's finished." },
    { q: "Is the service available throughout Germany?", a: "Yes, our portal is connected to nation-wide systems and covers all German registration districts." },
    { q: "Is my data secure?", a: "Absolutely. We use end-to-end SSL encryption for all transmissions and follow strict GDPR compliance for data processing." }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gov-bg">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500">Everything you need to know about digital deregistration.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-3xl border border-gov-border overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 text-left flex items-center justify-between font-bold"
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="px-8 pb-6 text-gray-500 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl mb-6">Need assistance?</h2>
            <p className="text-gray-500 mb-10 leading-relaxed">Our support team is available during office hours to help you with any questions regarding your deregistration.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gov-bg rounded-xl flex items-center justify-center text-gov-red">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase">Email Support</div>
                  <div className="font-bold">support@kfz-online.de</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gov-bg rounded-xl flex items-center justify-center text-gov-red">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase">Hotline</div>
                  <div className="font-bold">+49 30 1234567-0</div>
                </div>
              </div>
              <a 
                href="#"
                className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-green-600 transition-colors mt-4"
              >
                <MessageCircle className="w-6 h-6" />
                Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-gov-bg p-8 md:p-12 rounded-[40px] border border-gov-border">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Name</label>
                  <input type="text" className="w-full px-5 py-3 rounded-xl border border-gov-border focus:ring-2 focus:ring-gov-red/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Email</label>
                  <input type="email" className="w-full px-5 py-3 rounded-xl border border-gov-border focus:ring-2 focus:ring-gov-red/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Subject</label>
                <input type="text" className="w-full px-5 py-3 rounded-xl border border-gov-border focus:ring-2 focus:ring-gov-red/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Message</label>
                <textarea rows={4} className="w-full px-5 py-3 rounded-xl border border-gov-border focus:ring-2 focus:ring-gov-red/10"></textarea>
              </div>
              <button className="w-full bg-gov-text text-white py-4 rounded-xl font-bold hover:bg-gov-text/90 transition-all">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gov-text text-white/60 py-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Car className="text-gov-red w-8 h-8" />
              <span className="font-display font-extrabold text-xl text-white tracking-tight">Kfz Abmeldung Online</span>
            </div>
            <p className="max-w-sm mb-8 leading-relaxed">
              We provide professional digital services for vehicle deregistration in Germany. Secure, official, and simplified for modern users.
            </p>
            <div className="flex gap-4">
              <ShieldCheck className="w-10 h-10 text-white/20" />
              <CheckCircle2 className="w-10 h-10 text-white/20" />
              <Globe className="w-10 h-10 text-white/20" />
            </div>
          </div>
          <div>
            <h4 className="text-white text-base mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#start" className="text-gov-red font-bold">Start Now</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-base mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Imprint (Impressum)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GDPR Information</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Kfz Abmeldung Online. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-bold">Server status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="how-it-works">
        <Benefits />
      </div>
      <Pricing />
      <DeregistrationWizard />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
