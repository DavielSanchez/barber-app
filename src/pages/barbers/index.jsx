import React, { useState } from "react";
import TodayView from "./TodayView";
import AgendaView from "./AgendaView";
import BalanceView from "./BalanceView";
import ProfileView from "./ProfileView";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDay, faClock, faWallet, faUserCircle, faBell
} from "@fortawesome/free-solid-svg-icons";
import MainLayout from "../../components/layout/MainLayout";

const BarberDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState("today");

  const renderView = () => {
    switch (activeTab) {
      case "today": return <TodayView user={user} />;
      case "agenda": return <AgendaView />;
      case "balance": return <BalanceView />;
      case "profile": return <ProfileView user={user} />;
      default: return <TodayView />;
    }
  };

  return (
    <MainLayout user={user}>
      <div className="p-2 md:p-6 space-y-8 animate-in fade-in duration-500">
        
        {/* HEADER PARA MÓVIL (Oculto en PC porque MainLayout ya tiene header) */}
        <header className="md:hidden flex justify-between items-center mb-6">
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] text-text-muted italic">STAFF PANEL</p>
            <h1 className="text-2xl font-black italic tracking-tighter text-white">
              HOLA, <span className="text-primary">{user?.name?.split(' ')[0]}</span>
            </h1>
          </div>
          <button className="relative w-12 h-12 rounded-2xl bg-surface border border-main flex items-center justify-center text-white">
            <FontAwesomeIcon icon={faBell} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-bg text-[10px] font-black rounded-full flex items-center justify-center border-2 border-bg">2</span>
          </button>
        </header>

        <TodayView user={user}/>
      </div>
    </MainLayout>
  );
};

// Componente para Tabs en Desktop
const TabBtn = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick} 
    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black italic uppercase text-[10px] tracking-widest transition-all ${
      active ? "bg-primary text-bg shadow-lg" : "text-text-muted hover:text-white"
    }`}
  >
    <FontAwesomeIcon icon={icon} />
    {label}
  </button>
);

// Componente para Nav en Mobile
const NavButton = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? "text-primary scale-110" : "text-text-muted opacity-60"}`}>
    <FontAwesomeIcon icon={icon} className="text-xl" />
    <span className="text-[9px] font-black italic uppercase">{label}</span>
  </button>
);

export default BarberDashboard;