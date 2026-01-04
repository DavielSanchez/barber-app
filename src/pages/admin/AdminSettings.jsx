import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStore,
  faPalette,
  faScissors,
  faUsers,
  faClock,
  faCalendarCheck,
  faWallet,
  faBell,
  faAddressBook,
  faCogs,
  faSave,
  faCamera,
  faUndo,
  faTrash,
  faCheckCircle,
  faPlus,
  faLock,
  faSearch,
  faEllipsisV,
  faUserSlash,
  faPen,
  faCog,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";

const AdminSettings = ({ user }) => {
  const [activeTab, setActiveTab] = useState("barberia");
  const [isSaving, setIsSaving] = useState(false);

  // Estados de Branding para Preview en Tiempo Real
  const [branding, setBranding] = useState({
    nombre: "THE MASTER BARBER",
    primary: "#BE9B64",
    mode: "Dark",
  });

  const menuItems = [
    { id: "barberia", label: "Barbería", icon: faStore },
    { id: "visual", label: "Branding", icon: faPalette },
    { id: "horarios", label: "Horarios", icon: faClock },
    { id: "citas", label: "Reservas", icon: faCalendarCheck },
    { id: "pagos", label: "Pagos", icon: faWallet },
    { id: "notificaciones", label: "Alertas", icon: faBell },
    { id: "clientes", label: "Clientes", icon: faAddressBook },
    { id: "permisos", label: "Roles", icon: faLock },
    { id: "sistema", label: "Sistema", icon: faCogs },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "SISTEMA SINCRONIZADO",
        showConfirmButton: false,
        timer: 2000,
        background: "#121212",
        color: branding.primary,
      });
    }, 1000);
  };

  return (
    <MainLayout user={user}>
  <div className="p-4 md:p-8 max-w-[1600px] mx-auto animate-in fade-in duration-700">
    
    {/* HEADER DINÁMICO */}
    <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
      <div>
        <h2 className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none">
          Config <span className="text-primary">Master</span>
        </h2>
        <div className="flex items-center gap-2 mt-2">
          <FontAwesomeIcon
            icon={faCog}
            className="text-primary text-xs animate-spin [animation-duration:2.5s]"
          />
          <p className="text-text-muted text-[10px] font-black uppercase tracking-widest italic">
            Full Control Panel
          </p>
        </div>
      </div>
      <div className="flex gap-4 w-full md:w-auto">
        <Button className="bg-surface cursor-pointer border border-main px-6 py-4 rounded-2xl text-white/50 hover:text-white transition-all active:scale-95">
          <FontAwesomeIcon icon={faUndo} />
        </Button>
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className={`flex-1 cursor-pointer md:flex-none ${
            isSaving ? "bg-surface" : "bg-primary"
          } text-bg font-black italic tracking-widest px-10 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95`}
        >
          <FontAwesomeIcon
            icon={isSaving ? faCheckCircle : faSave}
            className={isSaving ? "animate-bounce" : ""}
          />
          {isSaving ? "PROCESANDO..." : "GUARDAR CAMBIOS"}
        </Button>
      </div>
    </div>

    {/* TABS NAVEGACIÓN CON SCROLL */}
    <div className="relative mb-8">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-bg to-transparent z-10" />
      <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 px-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl transition-all border whitespace-nowrap ${
              activeTab === item.id
                ? "text-bg shadow-xl scale-105 bg-primary border-primary"
                : "bg-surface border-main text-text-muted hover:text-white"
            }`}
          >
            <FontAwesomeIcon icon={item.icon} className="text-xs" />
            <span className="text-[10px] font-black uppercase italic tracking-widest">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>

    {/* GRID PRINCIPAL CORREGIDO (12 COLUMNAS) */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* PANEL DE CONFIGURACIÓN (8 de 12 columnas) */}
      <div className="lg:col-span-8 xl:col-span-9">
        <Card className="p-6 md:p-10 bg-surface border-main relative overflow-hidden min-h-[700px]">
          <div className="relative z-10">
            {activeTab === "barberia" && (
              <BarberiaView branding={branding} setBranding={setBranding} />
            )}
            {activeTab === "visual" && (
              <BrandingView branding={branding} setBranding={setBranding} />
            )}
            {activeTab === "servicios" && (
              <ServiciosView branding={branding} />
            )}
            {activeTab === "barberos" && (
              <BarberosView branding={branding} />
            )}
            {activeTab === "horarios" && <HorariosView />}
            {activeTab === "citas" && <ConfigCitasView />}
            {activeTab === "pagos" && <PagosView />}
            {activeTab === "notificaciones" && <NotificacionesView />}
            {activeTab === "clientes" && (
              <ClientesView branding={branding} />
            )}
            {activeTab === "permisos" && <RolesView branding={branding} />}
            {activeTab === "sistema" && <SistemaView />}
          </div>
        </Card>
      </div>

      {/* PREVIEW PANEL INTERACTIVO (4 de 12 columnas) */}
      <div className="lg:col-span-4 xl:col-span-3 hidden lg:block">
        <div className="sticky top-8">
          <Card className="p-4 xl:p-6 border-main bg-surface/30 backdrop-blur-xl relative overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] flex flex-col items-center">
            
            {/* Label de Preview */}
            <div className="flex items-center gap-2 mb-6 w-full px-2">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: branding.primary }}
                ></span>
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: branding.primary }}
                ></span>
              </span>
              <span className="text-[10px] font-black uppercase italic tracking-[0.2em] text-text-muted">
                Live Mobile Preview
              </span>
            </div>

            {/* CHASIS DEL TELÉFONO - Reducido ligeramente el padding para evitar cortes */}
            <div className="relative w-full max-w-[280px] aspect-[9/19.5] bg-[#0f0f0f] rounded-[3.5rem] p-[10px] border-[1px] border-white/10 shadow-[0_0_0_2px_#222,0_20_50_-10_rgba(0,0,0,1)]">
              {/* BOTONES LATERALES */}
              <div className="absolute -left-[2px] top-24 w-[3px] h-12 bg-[#333] rounded-l-md" />
              <div className="absolute -left-[2px] top-40 w-[3px] h-16 bg-[#333] rounded-l-md" />
              <div className="absolute -right-[2px] top-32 w-[3px] h-20 bg-[#333] rounded-r-md" />

              {/* PANTALLA */}
              <div className="h-full w-full rounded-[2.8rem] overflow-hidden relative bg-bg">
                {/* DYNAMIC ISLAND */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-full z-50 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] absolute right-3" />
                </div>

                {/* CONTENIDO DE LA APP */}
                <div
                  className={`h-full flex flex-col ${
                    branding.mode === "Dark"
                      ? "bg-bg text-white"
                      : "bg-[#f9f9f9] text-black"
                  }`}
                >
                  {/* Banner */}
                  <div className="h-32 shrink-0 relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                      style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1585744944822-2420f1334a81?q=80&w=500')`,
                      }}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-current"
                      style={{
                        color: branding.mode === "Dark" ? "#121212" : "#f9f9f9",
                      }}
                    />
                  </div>

                  {/* App Content */}
                  <div className="px-4 -mt-10 relative z-10 flex flex-col items-center text-center pb-8">
                    <div
                      className="w-16 h-16 rounded-[1.5rem] border-[4px] shadow-2xl flex items-center justify-center font-black italic text-2xl mb-3 transition-all"
                      style={{
                        backgroundColor: branding.primary,
                        borderColor:
                          branding.mode === "Dark" ? "#121212" : "#f9f9f9",
                        color: "#000",
                      }}
                    >
                      {branding.nombre?.substring(0, 2).toUpperCase() || "BP"}
                    </div>

                    <h5 className="font-black italic uppercase text-lg tracking-tighter mb-1 leading-tight">
                      {branding.nombre}
                    </h5>
                    <p className="text-[8px] font-black uppercase tracking-widest opacity-60 italic">
                      Premium Grooming Studio
                    </p>

                    {/* Botones */}
                    <div className="mt-8 w-full space-y-2">
                      <div
                        className="h-12 w-full rounded-xl flex items-center justify-center text-[10px] font-black uppercase italic shadow-lg"
                        style={{
                          backgroundColor: branding.primary,
                          color: "#000",
                        }}
                      >
                        Agendar Turno
                      </div>

                      <div
                        className="h-12 w-full rounded-xl border flex items-center justify-center text-[10px] font-black uppercase italic"
                        style={{
                          borderColor: "currentColor",
                          opacity: 0.6,
                        }}
                      >
                        Servicios
                      </div>
                    </div>

                    {/* Navbar Mock */}
                    <div className="mt-10 pt-4 border-t border-current/10 w-full grid grid-cols-4 gap-2 opacity-20">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-1 bg-current rounded-full" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Brillo de cristal */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-transparent to-white/10 z-40" />
              </div>
            </div>
            
            <p className="mt-6 text-[9px] font-black text-text-muted uppercase italic tracking-widest text-center leading-relaxed">
              Los cambios se aplican <br/> en tiempo real.
            </p>
          </Card>
        </div>
      </div>
    </div>
  </div>

  <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
</MainLayout>
  );
};

// --- MODULO: CLIENTES (FUNCIONAL) ---
const ClientesView = ({ branding }) => (
  <div className="space-y-8">
    <SectionHeader
      title="Base de Clientes"
      desc="Listado histórico y control de accesos."
    />
    <div className="relative mb-6">
      <FontAwesomeIcon
        icon={faSearch}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
      />
      <input
        className="w-full bg-bg border border-main p-4 pl-12 rounded-xl text-white outline-none focus:border-primary uppercase text-xs"
        placeholder="Buscar cliente por nombre o teléfono..."
      />
    </div>
    <div className="space-y-3">
      {[
        { n: "Julian Alvarez", t: "+54 11 223344", c: 12, s: "Vip" },
        { n: "Lionel Messi", t: "+54 11 998877", c: 45, s: "Legend" },
        { n: "Angel Di Maria", t: "+54 11 554433", c: 8, s: "Regular" },
      ].map((c) => (
        <div
          key={c.n}
          className="flex items-center justify-between p-4 bg-bg border border-main rounded-xl hover:bg-white/[0.02] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface border border-white/5 flex items-center justify-center text-[10px] font-black">
              {c.n.split(" ").map((x) => x[0])}
            </div>
            <div>
              <p className="text-xs font-black text-white uppercase italic leading-none">
                {c.n}
              </p>
              <p className="text-[9px] text-text-muted uppercase font-bold mt-1">
                {c.t}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-[9px] text-text-muted uppercase font-bold">
                Citas
              </p>
              <p className="text-xs font-black text-primary">{c.c}</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 text-text-muted hover:text-error transition-all">
                <FontAwesomeIcon icon={faUserSlash} size="xs" />
              </button>
              <button className="p-2 text-text-muted hover:text-white transition-all">
                <FontAwesomeIcon icon={faEllipsisV} size="xs" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- LOS COMPONENTES DE VISTA QUE YA TENÍAMOS PERO SINCRONIZADOS ---

const BarberiaView = ({ branding, setBranding }) => (
  <div className="space-y-8 animate-in fade-in">
    <SectionHeader
      title="Información de la Barbería"
      desc="Identidad y datos de contacto globales."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-2">
          Nombre comercial
        </label>
        <input
          className="w-full bg-bg border border-main p-4 rounded-2xl text-white font-bold outline-none focus:border-primary uppercase"
          value={branding.nombre}
          onChange={(e) => setBranding({ ...branding, nombre: e.target.value })}
        />
      </div>
      <InputBox label="Email de contacto" placeholder="info@master.com" />
      <InputBox label="Teléfono" placeholder="+1 234 567 890" />
      <SelectBox
        label="Zona Horaria"
        options={["GMT-5 (EST)", "GMT-3 (ART)", "GMT+1 (CET)"]}
      />
      <div className="md:col-span-2">
        <InputBox
          label="Dirección Física"
          placeholder="Av. Principal #123, Ciudad, País"
        />
      </div>
    </div>
  </div>
);

const BrandingView = ({ branding, setBranding }) => (
  <div className="space-y-8">
    <SectionHeader
      title="Identidad Visual"
      desc="Logos, colores y tipografía del sistema."
    />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <ImageUploader label="Logo Principal" />
      <ImageUploader label="Logo Alternativo" />
      <ImageUploader label="Favicon" />
      <ImageUploader label="Portada App" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-white uppercase italic border-b border-main pb-2">
          Paleta de Colores
        </h4>
        <div className="bg-bg border border-main p-4 rounded-2xl flex items-center justify-between">
          <span className="text-[9px] font-black text-white uppercase tracking-widest">
            Color Primario
          </span>
          <input
            type="color"
            className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer"
            value={branding.primary}
            onChange={(e) =>
              setBranding({ ...branding, primary: e.target.value })
            }
          />
        </div>
        <ColorPicker label="Fondo App" color="#121212" />
        <ColorPicker label="Color de Texto" color="#FFFFFF" />
      </div>
      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-white uppercase italic border-b border-main pb-2">
          Modo Visual
        </h4>
        <div className="flex gap-2">
          {["Light", "Dark", "Auto"].map((m) => (
            <button
              key={m}
              onClick={() => setBranding({ ...branding, mode: m })}
              style={{
                borderColor: branding.mode === m ? branding.primary : "",
                color: branding.mode === m ? branding.primary : "",
              }}
              className={`flex-1 py-4 border rounded-2xl text-[9px] font-black uppercase italic transition-all ${
                branding.mode === m
                  ? "bg-white/5 shadow-lg"
                  : "border-main text-text-muted"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <SelectBox
          label="Fuente de Títulos"
          options={["Geist Black", "Montserrat Bold", "Anton Italic"]}
        />
      </div>
    </div>
  </div>
);

const HorariosView = () => (
  <div className="space-y-8">
    <SectionHeader
      title="Horarios & Disponibilidad"
      desc="Gestión de apertura y días feriados."
    />
    <div className="grid grid-cols-1 gap-3">
      {[
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado",
        "Domingo",
      ].map((dia) => (
        <div
          key={dia}
          className="flex items-center justify-between p-4 bg-bg rounded-2xl border border-main hover:border-white/10 transition-all"
        >
          <div className="flex items-center gap-6">
            <Toggle active={dia !== "Domingo"} />
            <span
              className={`text-[11px] font-black uppercase italic tracking-widest ${
                dia === "Domingo" ? "text-text-muted" : "text-white"
              }`}
            >
              {dia}
            </span>
          </div>
          <div className="flex gap-3 items-center">
            <input
              type="time"
              className="bg-surface border border-main rounded-xl p-3 text-[10px] font-black text-white outline-none focus:border-primary"
              defaultValue="09:00"
            />
            <span className="text-text-muted font-bold">-</span>
            <input
              type="time"
              className="bg-surface border border-main rounded-xl p-3 text-[10px] font-black text-white outline-none focus:border-primary"
              defaultValue="20:00"
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ConfigCitasView = () => (
  <div className="space-y-8">
    <SectionHeader
      title="Configuración de Citas"
      desc="Reglas de tiempo y antelación mínima."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <InputBox label="Duración mínima turno (min)" placeholder="30" />
        <SelectBox
          label="Antelación mínima para agendar"
          options={["1 Hora", "2 Horas", "12 Horas", "24 Horas"]}
        />
      </div>
      <div className="space-y-6">
        <InputBox label="Tiempo entre citas (min)" placeholder="10" />
        <SelectBox
          label="Cancelación permitida hasta"
          options={["2 Horas", "6 Horas", "24 Horas"]}
        />
      </div>
    </div>
    <Card className="p-6 bg-primary/5 border-primary/20">
      <p className="text-[10px] font-black text-primary uppercase italic mb-4">
        Comportamiento del Calendario
      </p>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-white uppercase italic">
            Bloqueo automático feriados
          </span>{" "}
          <Toggle active={true} />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-white uppercase italic">
            Confirmación de cita obligatoria
          </span>{" "}
          <Toggle active={false} />
        </div>
      </div>
    </Card>
  </div>
);

const PagosView = () => (
  <div className="space-y-8">
    <SectionHeader
      title="Finanzas & Pagos"
      desc="Configuración de moneda y liquidaciones."
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SelectBox
        label="Moneda Local"
        options={["USD ($)", "ARS ($)", "EUR (€)", "MXN ($)"]}
      />
      <SelectBox
        label="Método de Cobro"
        options={["Solo Efectivo", "Efectivo + Transferencia", "Pago Online"]}
      />
      <div className="flex items-center justify-between p-4 bg-bg border border-main rounded-2xl h-full">
        <span className="text-[10px] font-black uppercase text-text-muted italic">
          Pago con Seña
        </span>
        <Toggle active={false} />
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface p-8 rounded-3xl border-2 border-primary/10">
      <div className="space-y-2 text-center">
        <p className="text-[10px] font-black text-text-muted uppercase italic">
          Comisión Barbería
        </p>
        <p className="text-4xl font-black text-white italic">40%</p>
        <input type="range" className="w-full accent-primary mt-4" />
      </div>
      <div className="space-y-2 text-center">
        <p className="text-[10px] font-black text-text-muted uppercase italic">
          Comisión Barbero
        </p>
        <p className="text-4xl font-black text-white italic">60%</p>
        <p className="text-[8px] text-primary/60 font-black uppercase italic mt-4">
          Calculado sobre precio bruto
        </p>
      </div>
    </div>
  </div>
);

const RolesView = ({ branding }) => (
  <div className="space-y-8">
    <SectionHeader
      title="Roles & Permisos"
      desc="Control de accesos para el equipo."
    />
    <div className="space-y-4">
      {["ADMINISTRADOR", "BARBERO", "RECEPCIÓN"].map((role) => (
        <div key={role} className="p-6 bg-bg border border-main rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h4
              className="font-black italic text-white uppercase tracking-widest"
              style={{
                color: role === "ADMINISTRADOR" ? branding.primary : "",
              }}
            >
              Rol: {role}
            </h4>
            <button className="text-[9px] font-black uppercase text-primary border-b border-primary italic">
              Editar Permisos
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Ver Finanzas",
              "Borrar Clientes",
              "Gestionar Staff",
              "Config. Sistema",
            ].map((p) => (
              <div key={p} className="flex items-center gap-2 opacity-60">
                <div
                  className={`w-3 h-3 rounded-full ${
                    role === "ADMINISTRADOR" ? "bg-primary" : "bg-white/10"
                  }`}
                />
                <span className="text-[9px] font-bold uppercase">{p}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const NotificacionesView = () => (
  <div className="space-y-8">
    <SectionHeader
      title="Alertas Automáticas"
      desc="Configuración de mensajes Push y Email."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="p-6 bg-bg border-main space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black text-white uppercase">
            Confirmación de Cita
          </span>{" "}
          <Toggle active={true} />
        </div>
        <p className="text-[9px] text-text-muted italic uppercase leading-tight font-bold">
          Enviado al momento de reservar.
        </p>
        <textarea
          className="w-full bg-surface border border-main p-4 rounded-xl text-white text-[10px] min-h-[80px]"
          defaultValue="¡Hola {cliente}! Tu turno con {barbero} el día {fecha} ha sido confirmado."
        />
      </Card>
      <Card className="p-6 bg-bg border-main space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black text-white uppercase">
            Recordatorio 1h Antes
          </span>{" "}
          <Toggle active={true} />
        </div>
        <p className="text-[9px] text-text-muted italic uppercase leading-tight font-bold">
          Optimiza la puntualidad del staff.
        </p>
        <textarea
          className="w-full bg-surface border border-main p-4 rounded-xl text-white text-[10px] min-h-[80px]"
          defaultValue="Tu cita comienza en 1 hora. ¡Te esperamos en {nombre_barberia}!"
        />
      </Card>
    </div>
  </div>
);

const SistemaView = () => (
  <div className="space-y-8">
    <SectionHeader
      title="Soporte & Sistema"
      desc="Mantenimiento técnico de la plataforma."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <SelectBox
          label="Idioma de Interfaz"
          options={["Español (Latam)", "English (US)", "Italiano"]}
        />
        <SelectBox
          label="Formato de Fecha"
          options={["DD/MM/YYYY", "MM/DD/YYYY"]}
        />
      </div>
      <div className="space-y-4">
        <p className="text-[10px] font-black text-white uppercase italic tracking-widest border-b border-main pb-2">
          Seguridad
        </p>
        <div className="flex justify-between items-center p-4 bg-bg border border-main rounded-2xl">
          <span className="text-[10px] font-black uppercase text-text-muted">
            Doble Factor de Autenticación
          </span>
          <Toggle active={true} />
        </div>
        <button className="w-full py-4 rounded-2xl bg-surface border border-main text-[10px] font-black uppercase text-white hover:bg-white hover:text-bg transition-all italic">
          Cambiar Contraseña Maestra
        </button>
      </div>
    </div>
    <div className="flex gap-4 border-t border-main pt-8">
      <button className="flex-1 py-4 bg-primary text-bg font-black uppercase italic rounded-2xl shadow-xl shadow-primary/10">
        Generar Backup (.SQL)
      </button>
      <button className="flex-1 py-4 bg-error text-white font-black uppercase italic rounded-2xl">
        Borrar Datos Temporales
      </button>
    </div>
  </div>
);

// --- COMPONENTES AUXILIARES (ATÓMICOS) ---

const SectionHeader = ({ title, desc }) => (
  <div className="mb-8">
    <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter leading-none mb-1">
      {title}
    </h3>
    <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.3em]">
      {desc}
    </p>
  </div>
);

const InputBox = ({ label, placeholder }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-2">
      {label}
    </label>
    <input
      className="w-full bg-bg border border-main p-4 rounded-2xl text-white font-bold outline-none focus:border-primary placeholder:text-white/5 transition-all"
      placeholder={placeholder}
    />
  </div>
);

const SelectBox = ({ label, options }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-2">
      {label}
    </label>
    <div className="relative">
      <select className="w-full bg-bg border border-main p-4 rounded-2xl text-white font-bold outline-none focus:border-primary appearance-none cursor-pointer uppercase text-[10px] italic">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
        <FontAwesomeIcon icon={faEllipsisV} size="xs" />
      </div>
    </div>
  </div>
);

const ColorPicker = ({ label, color }) => (
  <div className="bg-bg border border-main p-4 rounded-2xl flex items-center justify-between hover:border-white/10 transition-all cursor-pointer">
    <span className="text-[9px] font-black text-white uppercase tracking-widest">
      {label}
    </span>
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-mono text-text-muted uppercase">
        {color}
      </span>
      <div
        className="w-8 h-8 rounded-lg border border-white/10 shadow-lg shadow-black/40"
        style={{ backgroundColor: color }}
      />
    </div>
  </div>
);

const ImageUploader = ({ label }) => (
  <div className="aspect-square bg-bg border-2 border-dashed border-main rounded-2xl flex flex-col items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-all cursor-pointer group p-4 text-center">
    <FontAwesomeIcon
      icon={faCamera}
      className="mb-2 text-xl group-hover:scale-110 transition-transform"
    />
    <span className="text-[8px] font-black uppercase leading-tight italic">
      {label}
    </span>
  </div>
);

const Toggle = ({ active }) => (
  <div
    className={`w-11 h-6 rounded-full relative transition-all cursor-pointer ${
      active
        ? "bg-primary shadow-lg shadow-primary/20"
        : "bg-white/10 border border-white/10"
    }`}
  >
    <div
      className={`absolute top-1 w-4 h-4 rounded-full transition-all ${
        active ? "right-1 bg-bg shadow-lg" : "left-1 bg-text-muted"
      }`}
    />
  </div>
);

export default AdminSettings;
