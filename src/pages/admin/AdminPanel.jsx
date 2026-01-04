import React, { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faUserPlus,
  faChartArea,
  faUsersCog,
  faLayerGroup,
  faTrash,
  faFilePdf,
  faEdit,
  faPowerOff,
  faClock,
  faPercentage,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";
import {
  BARBERS as INITIAL_BARBERS,
  SERVICES as INITIAL_SERVICES,
} from "../../utils/mockData";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Swal from "sweetalert2";
import MainLayout from "../../components/layout/MainLayout";

const AdminPanel = ({ user }) => {
  const [activeSubTab, setActiveSubTab] = useState("metrics");
  const [barbers, setBarbers] = useState(INITIAL_BARBERS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [modal, setModal] = useState({ isOpen: false, type: null, data: null });

  // --- REPORTES ---
  const generatePDFReport = () => {
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();
    doc.setFillColor(18, 18, 18);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(190, 155, 100);
    doc.setFontSize(22);
    doc.text("BARBERPRO MASTER REPORT", 15, 25);
    doc.save(`Reporte_BarberPro_${Date.now()}.pdf`);
  };

  // --- CRUD LÓGICA EXTENDIDA ---
  const handleSave = (formData) => {
    if (modal.type === "barber") {
      if (formData.id) {
        setBarbers(barbers.map(b => b.id === formData.id ? formData : b));
      } else {
        setBarbers([...barbers, { ...formData, id: Date.now(), totalEarned: 0, status: 'active' }]);
      }
    } else {
      if (formData.id) {
        setServices(services.map(s => s.id === formData.id ? formData : s));
      } else {
        setServices([...services, { ...formData, id: Date.now(), status: 'active' }]);
      }
    }
    setModal({ isOpen: false, type: null, data: null });
    Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Guardado exitosamente", showConfirmButton: false, timer: 1500 });
  };

  const confirmDelete = (id, type) => {
    Swal.fire({
      title: "¿ELIMINAR?",
      text: "Se recomienda solo desactivar si existen citas previas.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#BE9B64",
      background: "#121212",
      color: "#fff",
    }).then((res) => {
      if (res.isConfirmed) {
        if (type === "barber") setBarbers(barbers.filter((b) => b.id !== id));
        else setServices(services.filter((s) => s.id !== id));
      }
    });
  };

  return (
    <MainLayout user={user}>
      <div className="p-2 md:p-6 space-y-8 animate-in fade-in duration-500">
        
        {/* HEADER ORIGINAL */}
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none">
              Control <span className="text-primary">Master</span>
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              <p className="text-text-muted text-[10px] font-black uppercase tracking-widest italic">Live Dashboard</p>
            </div>
          </div>
          <Button onClick={generatePDFReport} className="w-full md:w-auto bg-surface text-white font-black italic text-[11px] tracking-widest py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-primary hover:text-bg">
            <FontAwesomeIcon icon={faFilePdf} /> GENERAR REPORTE PDF
          </Button>
        </div>

        {/* NAVEGACIÓN ORIGINAL */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 w-full">
          <div className="grid grid-cols-3 bg-surface border border-main p-1 rounded-2xl w-full md:w-[400px]">
            <SubTabBtn active={activeSubTab === "metrics"} onClick={() => setActiveSubTab("metrics")} icon={faChartArea} label="Métricas" />
            <SubTabBtn active={activeSubTab === "team"} onClick={() => setActiveSubTab("team")} icon={faUsersCog} label="Equipo" />
            <SubTabBtn active={activeSubTab === "services"} onClick={() => setActiveSubTab("services")} icon={faLayerGroup} label="Servicios" />
          </div>

          {activeSubTab !== "metrics" && (
            <Button
              onClick={() => setModal({ isOpen: true, type: activeSubTab === "team" ? "barber" : "service", data: null })}
              className="w-full md:w-auto bg-surface text-white font-black italic text-[11px] tracking-widest px-8 py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-primary hover:text-bg transition-all"
            >
              <FontAwesomeIcon icon={activeSubTab === "team" ? faUserPlus : faPlus} />
              <span>Añadir {activeSubTab === "team" ? "Barbero" : "Servicio"}</span>
            </Button>
          )}
        </div>

        {/* VISTAS */}
        <div className="min-h-[400px]">
          {activeSubTab === "metrics" && <MetricsView />}
          {activeSubTab === "team" && (
            <TeamView 
              barbers={barbers} 
              onEdit={(b) => setModal({ isOpen: true, type: "barber", data: b })}
              onDelete={(id) => confirmDelete(id, "barber")} 
            />
          )}
          {activeSubTab === "services" && (
            <ServicesView 
              services={services} 
              onEdit={(s) => setModal({ isOpen: true, type: "service", data: s })}
              onDelete={(id) => confirmDelete(id, "service")} 
            />
          )}
        </div>
      </div>

      {modal.isOpen && (
        <AdminModal 
          type={modal.type} 
          editData={modal.data}
          allServices={services}
          onClose={() => setModal({ isOpen: false })} 
          onSave={handleSave} 
        />
      )}
    </MainLayout>
  );
};

// --- SUB-COMPONENTES EXTENDIDOS ---

const TeamView = ({ barbers, onEdit, onDelete }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {barbers.map((b) => (
      <Card key={b.id} className={`p-5 group border-main hover:border-primary transition-all ${b.status === 'inactive' ? 'opacity-50' : ''}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl bg-bg p-2 rounded-xl">{b.avatar || "👤"}</span>
            <div>
              <h4 className="font-black italic text-white uppercase">{b.name}</h4>
              <p className="text-[9px] font-bold text-primary uppercase">{b.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(b)} className="text-text-muted hover:text-primary transition-all"><FontAwesomeIcon icon={faEdit} /></button>
            <button onClick={() => onDelete(b.id)} className="text-text-muted hover:text-error transition-all"><FontAwesomeIcon icon={faTrash} /></button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-main/50">
          <div>
            <p className="text-[8px] text-text-muted uppercase font-black">Ganancia Total</p>
            <p className="text-white font-black italic text-sm">RD$ {b.totalEarned || 0}</p>
          </div>
          <div className="text-right">
            <p className="text-[8px] text-text-muted uppercase font-black">Comisión</p>
            <p className="text-primary font-black italic text-sm">{b.commissionValue}%</p>
          </div>
        </div>
      </Card>
    ))}
  </div>
);

const ServicesView = ({ services, onEdit, onDelete }) => (
  <Card className="p-0 border-main overflow-hidden bg-surface/50">
    <div className="divide-y divide-main">
      {services.map((s) => (
        <div key={s.id} className={`p-4 flex justify-between items-center hover:bg-white/5 transition-colors ${s.status === 'inactive' ? 'opacity-50' : ''}`}>
          <div className="flex items-center gap-3">
            <span className="text-xl bg-bg w-10 h-10 flex items-center justify-center rounded-lg">{s.icon || "✂️"}</span>
            <div>
              <h5 className="text-sm font-black italic text-white uppercase">{s.name}</h5>
              <p className="text-[9px] text-text-muted font-bold uppercase">{s.duration} MIN | {s.category || 'General'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-primary font-black italic text-lg">RD$ {s.price}</span>
            <div className="flex gap-3 ml-4">
              <button onClick={() => onEdit(s)} className="text-text-muted hover:text-primary"><FontAwesomeIcon icon={faEdit} size="sm"/></button>
              <button onClick={() => onDelete(s.id)} className="text-text-muted hover:text-error"><FontAwesomeIcon icon={faTrash} size="sm"/></button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const AdminModal = ({ type, editData, allServices, onClose, onSave }) => {
  const [formData, setFormData] = useState(editData || {
    name: "",
    price: "",
    duration: 30,
    email: "",
    commissionType: "percentage",
    commissionValue: 10,
    assignedServices: [],
    status: "active",
    schedule: { start: "09:00", end: "18:00" }
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg/90 backdrop-blur-sm animate-in fade-in">
      <Card className="w-full max-w-2xl p-8 border-primary shadow-2xl overflow-y-auto max-h-[90vh]">
        <h3 className="text-xl font-black italic uppercase text-white mb-6 underline decoration-primary underline-offset-8">
          {editData ? 'Editar' : 'Nuevo'} {type === 'barber' ? 'Barbero' : 'Servicio'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input 
              placeholder="Nombre" 
              className="w-full bg-surface border border-main p-4 rounded-xl text-white font-bold outline-none focus:border-primary" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            
            {type === "barber" ? (
              <>
                <input 
                  placeholder="Email" 
                  className="w-full bg-surface border border-main p-4 rounded-xl text-white font-bold outline-none focus:border-primary" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <div className="flex gap-2 items-center">
                  <FontAwesomeIcon icon={faPercentage} className="text-primary" />
                  <input 
                    type="number" 
                    placeholder="Comisión" 
                    className="w-full bg-surface border border-main p-4 rounded-xl text-white font-bold"
                    value={formData.commissionValue}
                    onChange={(e) => setFormData({ ...formData, commissionValue: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <input 
                  type="number" 
                  placeholder="Precio RD$" 
                  className="w-full bg-surface border border-main p-4 rounded-xl text-white font-bold"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
                <select 
                  className="w-full bg-surface border border-main p-4 rounded-xl text-white font-bold italic"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                >
                  {[15, 30, 45, 60, 90].map(m => <option key={m} value={m}>{m} MINUTOS</option>)}
                </select>
              </>
            )}
          </div>

          <div className="bg-bg/50 p-4 rounded-xl border border-main">
            <p className="text-[10px] font-black uppercase text-primary mb-3 italic">
              {type === 'barber' ? 'Asignar Servicios' : 'Configuración Extra'}
            </p>
            {type === 'barber' ? (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                {allServices.map(s => (
                  <label key={s.id} className="flex items-center gap-2 text-xs text-white font-bold cursor-pointer hover:text-primary transition-colors">
                    <input 
                      type="checkbox" 
                      className="accent-primary"
                      checked={formData.assignedServices?.includes(s.id)}
                      onChange={(e) => {
                        const services = formData.assignedServices || [];
                        setFormData({
                          ...formData,
                          assignedServices: e.target.checked ? [...services, s.id] : services.filter(id => id !== s.id)
                        });
                      }}
                    /> {s.name}
                  </label>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-[9px] text-text-muted italic uppercase">Vista previa de bloqueo de agenda:</p>
                <div className="text-center p-4 border border-dashed border-main rounded-lg">
                  <FontAwesomeIcon icon={faClock} className="text-primary mb-2" />
                  <p className="text-white font-black italic">{formData.duration} MIN</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <Button onClick={() => onSave(formData)} className="w-full h-14 font-black">GUARDAR CAMBIOS</Button>
          <button onClick={onClose} className="w-full text-[10px] font-black text-text-muted uppercase tracking-widest hover:text-white transition-colors">Cerrar</button>
        </div>
      </Card>
    </div>
  );
};

// --- RESTO DE SUB-COMPONENTES (Metrics, SubTabBtn, StatBox) SE MANTIENEN IGUAL QUE TU BASE ---

const MetricsView = () => {
  const [activeBar, setActiveBar] = useState(null);
  const data = [
    { m: "ENE", v: 4500, h: 45 }, { m: "FEB", v: 5200, h: 52 }, { m: "MAR", v: 8500, h: 85 },
    { m: "ABR", v: 6100, h: 61 }, { m: "MAY", v: 9500, h: 95 }, { m: "JUN", v: 7200, h: 72 }, { m: "JUL", v: 11000, h: 100 }
  ];

  return (
    <div className="space-y-6">
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <StatBox label="Ventas" value="$15.4k" change="+12%" />
    <StatBox label="Citas" value="432" change="+5%" />
    <StatBox label="Nuevos" value="56" change="+15%" />
    <StatBox label="Rating" value="4.9" change="TOP" />
  </div>

  <Card className="p-6 bg-surface overflow-hidden">
    <div className="flex justify-between items-center mb-6">
      <h4 className="text-[10px] font-black uppercase text-text-muted italic tracking-widest">Ingresos Mensuales</h4>
      {/* Mantenemos un espacio reservado para el valor para evitar saltos de línea */}
      <div className="h-8 flex items-center">
        {activeBar ? (
          <span className="text-primary font-black italic text-2xl animate-in fade-in slide-in-from-right-2 tracking-tighter">
            ${activeBar.v.toLocaleString()}
          </span>
        ) : (
          <span className="text-white/10 font-black italic text-2xl tracking-tighter">$0.00</span>
        )}
      </div>
    </div>

    {/* Contenedor del Gráfico */}
    <div className="h-64 flex items-end justify-between gap-2 md:gap-4 pt-12 relative">
      {data.map((d, i) => {
        const isActive = activeBar?.m === d.m;
        const isDimmed = activeBar && activeBar.m !== d.m;

        return (
          <div 
            key={i} 
            className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group"
            onMouseEnter={() => setActiveBar(d)} 
            onMouseLeave={() => setActiveBar(null)}
          >
            {/* Espacio para la barra */}
            <div className="relative w-full flex flex-col items-center justify-end h-full">
              
              {/* Tooltip flotante mejorado */}
              <div className={`absolute -top-8 transition-all duration-300 pointer-events-none ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
                <div className="bg-white text-bg text-[9px] font-black px-2 py-1 rounded shadow-2xl relative">
                  ${d.v}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                </div>
              </div>

              {/* La Barra */}
              <div 
                className={`w-full max-w-[42px] transition-all duration-500 ease-out rounded-t-xl origin-bottom ${
                  isDimmed 
                    ? "bg-primary/10 opacity-20 scale-x-90" 
                    : isActive 
                      ? "bg-primary shadow-[0_-5px_20px_rgba(212,175,55,0.4)] scale-x-105" 
                      : "bg-primary/80"
                }`}
                style={{ height: `${d.h}%` }}
              />
            </div>

            {/* Etiqueta del Mes */}
            <span className={`text-[9px] font-black italic mt-4 transition-colors duration-300 ${isActive ? "text-primary" : "text-text-muted"}`}>
              {d.m}
            </span>
          </div>
        );
      })}
    </div>
  </Card>
</div>
  );
};

const StatBox = ({ label, value, change }) => (
  <Card className="p-4 md:p-6 border-l-4 border-primary bg-surface/50">
    <p className="text-[9px] font-black uppercase text-text-muted mb-1">{label}</p>
    <div className="flex items-baseline justify-between">
      <h5 className="text-xl md:text-2xl font-black italic text-white">{value}</h5>
      <span className="text-success text-[8px] font-bold">{change}</span>
    </div>
  </Card>
);
const SubTabBtn = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col md:flex-row items-center justify-center gap-1 md:gap-3 py-3 rounded-xl transition-all ${active ? "bg-primary text-bg shadow-lg" : "text-text-muted hover:text-white"}`}>
    <FontAwesomeIcon icon={icon} className="text-xs" />
    <span className="text-[8px] md:text-[10px] font-black uppercase italic">{label}</span>
  </button>
);

export default AdminPanel;