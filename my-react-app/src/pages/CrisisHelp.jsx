import React from 'react';

const CrisisHelp = () => {
  return (
    <div className="max-w-4xl mx-auto p-10 text-center space-y-10">
      <div className="bg-red-50 p-12 rounded-[3rem] border-2 border-red-100">
        <h1 className="text-4xl font-black text-red-600 mb-4">Emergency Support</h1>
        <p className="text-red-700 text-lg mb-8">If you are in immediate danger, please use the resources below.</p>
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Suicide Prevention Lifeline</span>
            <a href="tel:14416" className="text-red-600 font-black text-2xl">14416</a>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Emergency Services</span>
            <a href="tel:108" className="text-red-600 font-black text-2xl">108</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Global (150+ countries)</span>
            <span className="text-slate-600">Varies by country</span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">United States — Suicide & Crisis Lifeline</span>
            <div className="text-right">
              <a href="tel:988" className="text-red-600 font-black text-2xl block">988</a>
              <span className="text-sm text-slate-500">Text HOME to <a href="tel:741741" className="text-red-600 font-bold">741741</a></span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">United Kingdom — Samaritans</span>
            <a href="tel:116123" className="text-red-600 font-black text-2xl">116 123</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Canada — Talk Suicide Canada</span>
            <a href="tel:+18334564566" className="text-red-600 font-black text-2xl">1-833-456-4566</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Australia — Lifeline</span>
            <a href="tel:131114" className="text-red-600 font-black text-2xl">13 11 14</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Germany — Telefonseelsorge</span>
            <div className="text-right">
              <a href="tel:08001110111" className="text-red-600 font-black text-2xl block">0800 111 0 111</a>
              <a href="tel:08001110222" className="text-red-600 font-black text-sm block">0800 111 0 222</a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">France — SOS Suicide</span>
            <a href="tel:+33145394000" className="text-red-600 font-black text-2xl">01 45 39 40 00</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">India — iCall / Vandrevala</span>
            <div className="text-right">
              <a href="tel:+919152987821" className="text-red-600 font-black text-2xl block">+91 91529 87821</a>
              <a href="tel:18602662345" className="text-red-600 font-black text-sm block">1860 266 2345</a>
              <span className="text-xs text-slate-500 block">Emergency: 112 · Ambulance: 108 · Suicide prevention: 14416</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">South Africa — SADAG</span>
            <a href="tel:0800567567" className="text-red-600 font-black text-2xl">0800 567 567</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Japan — Tokyo Suicide Prevention Centre</span>
            <a href="tel:+81352869090" className="text-red-600 font-black text-2xl">03-5286-9090</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Brazil — CVV</span>
            <a href="tel:188" className="text-red-600 font-black text-2xl">188</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">UAE — Mental Health Support (HOPE)</span>
            <a href="tel:8004673" className="text-red-600 font-black text-2xl">800-HOPE (4673)</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Pakistan — Umang Helpline</span>
            <a href="tel:+923117786264" className="text-red-600 font-black text-2xl">0311 7786264</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Bangladesh — Kaan Pete Roi</span>
            <a href="tel:199" className="text-red-600 font-black text-2xl">199</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
            <span className="font-bold text-slate-800">Nepal — TPO Nepal</span>
            <a href="tel:16600100080" className="text-red-600 font-black text-2xl">1660 01 000 80</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisHelp;