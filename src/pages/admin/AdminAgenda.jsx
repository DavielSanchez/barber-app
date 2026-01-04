import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClock,
  faTrash,
  faCheck,
  faFilter,
  faPlus,
  faChevronLeft,
  faChevronRight,
  faSearch
} from "@fortawesome/free-solid-svg-icons";

const AdminAgenda = ({ user }) => {
  // Estado para citas (Simulando la data del día)
  const [appointments, setAppointments] = useState([
    { id: 1, client: "Marcos Sosa", barber: "Enzo", service: "Corte + Barba", time: "10:00", status: "pendiente", price: 25 },
    { id: 2, client: "Santi Perez", barber: "Franco", service: "Corte Clásico", time: "11:30", status: "completado", price: 18 },
    { id: 3, client: "Lucas Diaz", barber: "Nico", service: "Perfilado", time: "12:15", status: "pendiente", price: 12 },
    { id: 4, client: "Julian Gomez", barber: "Enzo", service: "Corte + Color", time: "13:00", status: "pendiente", price: 45 },
  ]);

  const [filter, setFilter] = useState("todos");

  // Acciones rápidas
  const toggleComplete = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: apt.status === "completado" ? "pendiente" : "completado" } : apt
    ));
  };

  const deleteAppointment = (id) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  return (
    <MainLayout user={user}>
      <div className="p-2 md:p-6 space-y-8 animate-in fade-in duration-500">
        
        {/* HEADER DE AGENDA */}
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-center mb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none">
              Agenda <span className="text-primary">Global</span>
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <FontAwesomeIcon icon={faCalendarCheck} className="text-primary text-xs" />
              <p className="text-text-muted text-[10px] font-black uppercase tracking-widest italic">
                Control de Turnos
              </p>
            </div>
          </div>

          {/* Selector de Fecha Estilizado */}
          <div className="flex items-center bg-surface border border-main p-1 rounded-2xl">
            <button className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-white transition-colors">
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <div className="px-4 text-center">
              <p className="text-[10px] font-black text-primary uppercase italic leading-none">Jueves</p>
              <p className="text-white font-black italic uppercase">12 Octubre</p>
            </div>
            <button className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-white transition-colors">
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>

        {/* BARRA DE FILTROS Y BÚSQUEDA */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-80">
            <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-xs" />
            <input 
              placeholder="BUSCAR CLIENTE..." 
              className="w-full bg-surface border border-main p-4 pl-12 rounded-2xl text-[11px] font-black italic text-white uppercase outline-none focus:border-primary transition-all"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {["todos", "pendiente", "completado"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase italic tracking-widest transition-all whitespace-nowrap border ${
                  filter === f 
                    ? "bg-primary text-bg border-primary shadow-lg shadow-primary/20" 
                    : "bg-surface text-text-muted border-main hover:border-primary/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* LISTADO DE CITAS */}
        <div className="space-y-4">
          <Card className="p-0 border-main overflow-hidden bg-surface/50 backdrop-blur-md">
            <div className="divide-y divide-main">
              {appointments
                .filter(apt => filter === "todos" || apt.status === filter)
                .map((apt) => (
                <div key={apt.id} className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-white/5 transition-all group">
                  
                  {/* Info Principal */}
                  <div className="flex items-center gap-5">
                    {/* Time Box */}
                    <div className="flex flex-col items-center justify-center min-w-[70px] h-16 bg-main border border-white/5 rounded-2xl shadow-xl">
                      <span className="text-white font-black italic text-base leading-none">{apt.time}</span>
                      <FontAwesomeIcon icon={faClock} className="text-[9px] text-primary mt-1" />
                    </div>
                    
                    <div>
                      <h5 className="text-lg font-black italic text-white uppercase leading-tight">{apt.client}</h5>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <span className="text-[10px] text-primary font-black uppercase tracking-widest italic">{apt.barber}</span>
                        <span className="w-1 h-1 rounded-full bg-main"></span>
                        <span className="text-[10px] text-text-muted font-bold uppercase tracking-tighter">{apt.service}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status y Acciones */}
                  <div className="flex items-center justify-between w-full md:w-auto gap-8">
                    <div className="flex flex-col items-end">
                      <span className={`text-[9px] font-black uppercase px-4 py-1.5 rounded-lg border mb-1 tracking-tighter ${
                        apt.status === "completado" 
                          ? "border-success/30 text-success bg-success/10" 
                          : "border-warning/30 text-warning bg-warning/10"
                      }`}>
                        {apt.status}
                      </span>
                      <span className="text-white font-black italic text-sm tracking-widest">${apt.price}</span>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => toggleComplete(apt.id)}
                        className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all border ${
                          apt.status === "completado"
                            ? "bg-success text-bg border-success shadow-lg shadow-success/20"
                            : "bg-surface border-main text-text-muted hover:text-success hover:border-success"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCheck} />
                      </button>
                      
                      <button 
                        onClick={() => deleteAppointment(apt.id)}
                        className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface border border-main text-text-muted hover:text-error hover:border-error transition-all"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* RESUMEN DE CAJA DEL DÍA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 bg-surface border-l-4 border-primary">
            <p className="text-[10px] font-black text-text-muted uppercase italic mb-1">Citas Totales</p>
            <p className="text-2xl font-black italic text-white">{appointments.length}</p>
          </Card>
          <Card className="p-6 bg-surface border-l-4 border-success">
            <p className="text-[10px] font-black text-text-muted uppercase italic mb-1">Completadas</p>
            <p className="text-2xl font-black italic text-white">{appointments.filter(a => a.status === "completado").length}</p>
          </Card>
          <Card className="p-6 bg-primary">
            <p className="text-[10px] font-black text-bg uppercase italic mb-1">Total Caja</p>
            <p className="text-2xl font-black italic text-bg">
              ${appointments.reduce((acc, curr) => acc + curr.price, 0)}
            </p>
          </Card>
        </div>
      </div>

      {/* Botón Flotante para nueva cita (Opcional) */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-bg rounded-2xl shadow-2xl shadow-primary/40 flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition-all z-50">
        <FontAwesomeIcon icon={faPlus} />
      </button>

    </MainLayout>
  );
};

export default AdminAgenda;