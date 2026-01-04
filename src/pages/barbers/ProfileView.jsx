import React from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSignOutAlt, faMoon, faBell, faGlobe, 
  faCamera, faCertificate, faShieldAlt, faUserCircle
} from "@fortawesome/free-solid-svg-icons";
import MainLayout from "../../components/layout/MainLayout";

const ProfileView = ({ user }) => {
  const handleLogout = () => {
    localStorage.removeItem('barberUser');
    window.location.href = '/';
  };

  return (
    <MainLayout user={user}>
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
        
        {/* HEADER DESKTOP */}
        <div className="hidden md:block mb-10">
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            AJUSTES DE <span className="text-primary">PERFIL</span>
          </h1>
          <p className="text-text-muted font-bold text-xs uppercase tracking-[0.3em] mt-2">
            Gestiona tu identidad y preferencias del sistema
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMNA IZQUIERDA: TARJETA DE IDENTIDAD (4 COLS) */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-8 bg-surface border-main relative overflow-hidden text-center group">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-primary/20 to-transparent"></div>
              
              <div className="relative mt-4">
                <div className="relative inline-block">
                  <div className="w-32 h-32 bg-bg border-4 border-primary p-1 rounded-[40px] shadow-2xl mx-auto overflow-hidden">
                    <div className="w-full h-full bg-surface rounded-[32px] flex items-center justify-center text-5xl">
                      {user?.avatar || '🧔‍♂️'}
                    </div>
                  </div>
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-bg rounded-2xl flex items-center justify-center border-4 border-bg hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={faCamera} size="sm" />
                  </button>
                </div>

                <div className="mt-6">
                  <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter">
                    {user?.name || "Marcos Krueger"}
                  </h3>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <FontAwesomeIcon icon={faCertificate} className="text-primary text-[10px]" />
                    <p className="text-primary text-[11px] font-black uppercase tracking-[0.3em]">
                      Senior Master Barber
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-main/50 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-black text-text-muted uppercase italic">Servicios</p>
                  <p className="text-xl font-black italic text-white uppercase">1,240</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-text-muted uppercase italic">Rating</p>
                  <p className="text-xl font-black italic text-primary uppercase">4.95</p>
                </div>
              </div>
            </Card>

            <Button 
              onClick={handleLogout}
              className="w-full bg-error/10 text-error border border-error/20 font-black italic py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-error hover:text-bg transition-all"
            >
              <FontAwesomeIcon icon={faSignOutAlt} /> CERRAR SESIÓN
            </Button>
          </div>

          {/* COLUMNA DERECHA: AJUSTES (8 COLS) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* SECCIÓN DATOS */}
            <div className="bg-surface/50 border border-main p-8 rounded-[32px] space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <FontAwesomeIcon icon={faUserCircle} className="text-primary" />
                <h4 className="text-xs font-black uppercase text-white tracking-widest italic">Información Personal</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProfileInput label="Nombre de Usuario" value={user?.name} />
                <ProfileInput label="Teléfono / WhatsApp" value="809-555-0123" />
                <ProfileInput label="Correo Electrónico" value={user?.email || "marcos.k@barberpro.com"} readOnly />
                <ProfileInput label="Contraseña" value="********" readOnly />
              </div>
            </div>

            {/* SECCIÓN PREFERENCIAS */}
            <div className="bg-surface/50 border border-main p-8 rounded-[32px]">
              <div className="flex items-center gap-3 mb-6">
                <FontAwesomeIcon icon={faShieldAlt} className="text-primary" />
                <h4 className="text-xs font-black uppercase text-white tracking-widest italic">Preferencias de Sistema</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y md:divide-y-0 divide-main/50">
                <SettingsToggle icon={faMoon} label="Interfaz Modo Oscuro" active />
                <SettingsToggle icon={faBell} label="Notificaciones Push" active />
                <SettingsToggle icon={faGlobe} label="Idioma del Panel" value="Español (RD)" />
                <SettingsToggle icon={faShieldAlt} label="Seguridad Biométrica" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
};

const ProfileInput = ({ label, value, readOnly }) => (
  <div className={`space-y-2 ${readOnly ? "opacity-60" : ""}`}>
    <label className="text-[10px] font-black text-text-muted uppercase italic ml-1 tracking-widest">
      {label}
    </label>
    <div className="relative group">
      <input
        readOnly={readOnly}
        defaultValue={value}
        className="w-full bg-bg/50 border border-main p-4 rounded-2xl text-white font-bold text-sm outline-none group-hover:border-primary/50 focus:border-primary transition-all"
      />
      {readOnly && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
           <FontAwesomeIcon icon={faShieldAlt} className="text-[10px] text-text-muted" />
        </div>
      )}
    </div>
  </div>
);

const SettingsToggle = ({ icon, label, active, value }) => (
  <div className="flex justify-between items-center py-5 md:py-6 border-b border-main/30 last:border-0">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-bg border border-main text-text-muted`}>
        <FontAwesomeIcon icon={icon} className="text-xs" />
      </div>
      <span className="text-[11px] font-black uppercase italic text-white tracking-tight">
        {label}
      </span>
    </div>
    {value ? (
      <button className="text-[10px] font-black text-primary border border-primary/20 bg-primary/5 px-4 py-2 rounded-xl italic uppercase hover:bg-primary hover:text-bg transition-all">
        {value}
      </button>
    ) : (
      <div
        className={`w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300 ${
          active ? "bg-primary shadow-[0_0_15px_-5px_rgba(212,175,55,0.8)]" : "bg-main"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-bg shadow-md transition-all duration-300 ${
            active ? "right-1" : "left-1"
          }`}
        />
      </div>
    )}
  </div>
);

export default ProfileView;