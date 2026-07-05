import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Instagram, Clock, Send, ShieldCheck } from 'lucide-react';
import { ContactDetails } from '../types';
import { submitContactMessage } from '../lib/messageService';

interface ContactPageProps {
  contactDetails: ContactDetails;
}

export default function ContactPage({ contactDetails }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim()
      });
      
      setIsSubmitting(false);
      setIsSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      
      // Reset success state after a while
      setTimeout(() => setIsSuccess(false), 8000);
    } catch (err) {
      console.error('Failed to submit message:', err);
      setIsSubmitting(false);
      alert('There was an issue submitting your message. Please try again.');
    }
  };

  return (
    <div id="contact-us-page" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-3 font-sans text-xs text-slate-400 leading-relaxed">
          Have an enquiry about bulk orders, specifications customization, or delivery details? Write us a message or contact our social support channels instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Store Info (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-[#0B0F19] border border-slate-800/80 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 -mt-24 -mr-24 h-64 w-64 rounded-full bg-indigo-500/5 blur-2xl pointer-events-none" />

          <div className="relative space-y-8">
            <div>
              <h2 className="font-display font-extrabold text-xl tracking-tight">{contactDetails.storeName}</h2>
              <p className="mt-1 font-sans text-xs text-slate-400">{contactDetails.subtitle}</p>
            </div>

            {/* Contacts details list */}
            <div className="space-y-6 font-sans text-xs">
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl text-indigo-300">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Phone Hotlines</span>
                  {contactDetails.phone1 && <span className="font-semibold block mt-0.5 text-white">{contactDetails.phone1}</span>}
                  {contactDetails.phone2 && <span className="text-slate-300 block mt-0.5">{contactDetails.phone2}</span>}
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl text-indigo-300">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Email Support</span>
                  {contactDetails.email1 && <span className="font-semibold block mt-0.5 text-white">{contactDetails.email1}</span>}
                  {contactDetails.email2 && <span className="text-slate-300 block mt-0.5">{contactDetails.email2}</span>}
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl text-indigo-300">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Headquarters Location</span>
                  {contactDetails.addressLine1 && <span className="font-semibold block mt-0.5 text-white">{contactDetails.addressLine1}</span>}
                  {contactDetails.addressLine2 && <span className="text-slate-300 block mt-0.5">{contactDetails.addressLine2}</span>}
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl text-indigo-300">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Business Hours</span>
                  {contactDetails.hoursLine1 && <span className="font-semibold block mt-0.5 text-white">{contactDetails.hoursLine1}</span>}
                  {contactDetails.hoursLine2 && <span className="text-slate-300 block mt-0.5">{contactDetails.hoursLine2}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Social quick connections */}
          <div className="border-t border-slate-800/80 pt-6 mt-8 relative text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-3">Connect Socially</span>
            <div className="flex gap-3">
              {contactDetails.whatsappUrl && (
                <button
                  onClick={() => window.open(contactDetails.whatsappUrl, '_blank')}
                  className="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </button>
              )}

              {contactDetails.instagramUrl && (
                <button
                  onClick={() => window.open("https://ig.me/m/computer_shop_online", '_blank')}
                  className="flex items-center space-x-1.5 px-3 py-2 bg-gradient-to-r from-purple-600 to-rose-500 hover:opacity-90 rounded-xl text-xs font-semibold text-white transition-opacity cursor-pointer"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-[#0D1220] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
          <div>
            <h2 className="font-display font-extrabold text-xl text-white mb-1.5 text-left">Send a Secure Message</h2>
            <p className="font-sans text-xs text-slate-400 mb-6 text-left">Our system routes enquiries directly to authorized regional handlers.</p>

            {isSuccess && (
              <div className="mb-6 flex items-center space-x-3 bg-emerald-950/30 border border-emerald-900/30 rounded-2xl p-4 text-emerald-400 animate-fade-in">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
                <div className="font-sans text-xs text-left">
                  <span className="font-bold block">Message Transmitted Successfully!</span>
                  <span className="text-slate-300 block mt-0.5">We have received your enquiry. A specialist will follow up in 1-2 hours.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Bulk order pricing query"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Message Details</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your questions or customization requests..."
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] p-3.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center space-x-1.5 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 disabled:opacity-40 disabled:text-slate-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-950/40 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? 'Sending Message...' : 'Submit Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
        
      </div>
    </div>
  );
}
