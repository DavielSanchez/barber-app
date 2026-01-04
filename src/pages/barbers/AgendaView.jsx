import React, { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faCheck, faTimes, faUser, faCalendarAlt, 
  faSearch, faFilter, faChevronRight, faPhone 
} from "@fortawesome/free-solid-svg-icons";
import MainLayout from "../../components/layout/MainLayout";

const AgendaView = ({ user }) => {
  const [selectedDay, setSelectedDay] = useState("Hoy");
  const days = ["Hoy", "Mañana", "Lun 05", "Mar 06", "Mie 07", "Jue 08", "Vie 09"];

  return (
    <MainLayout user={user}>
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
        
        {/* HEADER DE AGENDA CON BUSCADOR (Desktop) */}
        <div className="hidden md:flex justify-between items-end mb-4">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
              MI <span className="text-primary">AGENDA</span>
            </h1>
            <p className="text-text-muted font-bold text-xs uppercase tracking-[0.3em] mt-2">
              Gestiona tus turnos y disponibilidad
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="relative">
              <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-xs" />
              <input 
                type="text" 
                placeholder="BUSCAR CLIENTE..." 
                className="bg-surface border border-main rounded-xl py-3 pl-10 pr-4 text-[10px] font-black italic text-white focus:border-primary outline-none transition-all w-64"
              />
            </div>
            <button className="bg-surface border border-main w-12 h-12 rounded-xl text-text-muted hover:text-primary transition-colors">
              <FontAwesomeIcon icon={faFilter} />
            </button>
          </div>
        </div>

        {/* SELECTOR DE DÍAS (Scrollable) */}
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`flex-shrink-0 min-w-[100px] md:min-w-[140px] p-4 md:p-6 rounded-[24px] border transition-all flex flex-col items-center gap-2 ${
                selectedDay === d
                  ? "bg-primary border-primary text-bg shadow-[0_10px_30px_-10px_rgba(212,175,55,0.4)] scale-105"
                  : "bg-surface border-main text-text-muted hover:border-white/20"
              }`}
            >
              <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">{d === "Hoy" || d === "Mañana" ? d : d.split(' ')[0]}</span>
              {d.includes(' ') && <span className="text-xl md:text-2xl font-black italic leading-none">{d.split(' ')[1]}</span>}
              {!d.includes(' ') && <FontAwesomeIcon icon={faCalendarAlt} className="text-sm opacity-50" />}
            </button>
          ))}
        </div>

        {/* LISTA DE CITAS - GRID EN DESKTOP */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AppointmentCard status="pendiente" time="09:00 AM" client="Jose Manuel" service="Corte Clásico" phone="809-555-0101" />
          <AppointmentCard status="confirmada" time="10:30 AM" client="Luis Perez" service="Combo Master" phone="809-555-0202" />
          <AppointmentCard status="completada" time="11:45 AM" client="Ramon Diaz" service="Perfilado Barba" phone="809-555-0303" />
          <AppointmentCard status="cancelada" time="01:00 PM" client="Alex S." service="Corte Niño" phone="809-555-0404" />
          <AppointmentCard status="confirmada" time="02:30 PM" client="Mario Casas" service="Skin Fade" phone="809-555-0505" />
          <AppointmentCard status="pendiente" time="04:00 PM" client="Dani R." service="Barba Express" phone="809-555-0606" />
        </div>
      </div>
    </MainLayout>
  );
};

const AppointmentCard = ({ status, time, client, service, phone }) => {
  const statusStyles = {
    pendiente: { color: "border-l-text-muted", badge: "bg-surface text-text-muted", iconColor: "text-text-muted" },
    confirmada: { color: "border-l-success", badge: "bg-success/20 text-success", iconColor: "text-success" },
    completada: { color: "border-l-primary", badge: "bg-primary/20 text-primary opacity-60", iconColor: "text-primary" },
    cancelada: { color: "border-l-error", badge: "bg-error/20 text-error", iconColor: "text-error" },
  };

  const currentStyle = statusStyles[status];

  return (
    <Card className={`group relative p-6 border-main border-l-4 ${currentStyle.color} transition-all hover:translate-x-1 hover:bg-white/5 ${status === 'cancelada' ? 'opacity-40 grayscale' : ''}`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-6">
          {/* HORA */}
          <div className="text-center min-w-[70px]">
            <p className="text-lg font-black italic text-white leading-none">{time.split(' ')[0]}</p>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-tighter">{time.split(' ')[1]}</p>
          </div>

          {/* INFO CLIENTE */}
          <div className="h-10 w-[1px] bg-main hidden md:block"></div>
          
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded italic ${currentStyle.badge}`}>
                {status}
              </span>
            </div>
            <h5 className="font-black italic text-xl text-white uppercase tracking-tighter group-hover:text-primary transition-colors">
              {client}
            </h5>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
              {service}
            </p>
          </div>
        </div>
        
        {/* ACCIONES */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex gap-2 mr-4 opacity-0 group-hover:opacity-100 transition-opacity">
             <button className="w-10 h-10 rounded-full bg-surface border border-main text-white hover:border-primary transition-all">
                <FontAwesomeIcon icon={faPhone} size="xs" />
             </button>
          </div>

          <div className="flex gap-2">
            {status === 'pendiente' && (
              <button className="w-12 h-12 rounded-2xl bg-success text-bg hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faCheck} />
              </button>
            )}
            <button className="w-12 h-12 rounded-2xl bg-surface border border-main text-white hover:bg-white/5 transition-all">
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AgendaView;