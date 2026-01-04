import React from "react";
import { Card } from "../../components/ui/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faWallet, faCheckCircle, faArrowTrendUp, 
  faCalendarAlt, faDownload, faFilter 
} from "@fortawesome/free-solid-svg-icons";
import MainLayout from "../../components/layout/MainLayout";

const BalanceView = ({ user }) => {
  return (
    <MainLayout user={user}>
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700">
        
        {/* HEADER DE FINANZAS */}
        <div className="hidden md:flex justify-between items-end mb-4">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
              MIS <span className="text-primary">FINANZAS</span>
            </h1>
            <p className="text-text-muted font-bold text-xs uppercase tracking-[0.3em] mt-2">
              Seguimiento de tus ingresos y comisiones
            </p>
          </div>
          
          <button className="bg-primary text-bg font-black italic px-6 py-3 rounded-xl text-[10px] uppercase flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20">
            <FontAwesomeIcon icon={faDownload} /> EXPORTAR REPORTE
          </button>
        </div>

        {/* DASHBOARD DE INGRESOS (GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* CARD PRINCIPAL (Más grande en PC) */}
          <Card className="lg:col-span-2 p-8 bg-surface border-primary/40 border-2 relative overflow-hidden flex flex-col justify-center min-h-[250px]">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] -rotate-12">
              <FontAwesomeIcon icon={faWallet} size="10x" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FontAwesomeIcon icon={faArrowTrendUp} size="xs" />
                </div>
                <p className="text-xs font-black text-text-muted uppercase italic tracking-[0.2em]">Balance por cobrar</p>
              </div>
              
              <h2 className="text-6xl font-black italic text-primary tracking-tighter mb-8">
                RD$ 15,400.<span className="text-3xl opacity-50">00</span>
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-main pt-8">
                <Stat mini label="Este Mes" value="RD$ 42.1K" color="text-white" />
                <Stat mini label="Servicios" value="142" color="text-white" />
                <Stat mini label="Propinas" value="RD$ 3,250" color="text-success" />
                <Stat mini label="Retiros" value="RD$ 26.0K" color="text-error" />
              </div>
            </div>
          </Card>

          {/* CARD DE RENDIMIENTO / META */}
          <Card className="p-8 bg-primary/5 border-primary/20 flex flex-col justify-between relative overflow-hidden">
             <div className="relative z-10">
                <p className="text-[10px] font-black text-primary uppercase italic tracking-widest mb-6 text-center lg:text-left">Tu Rendimiento</p>
                <div className="flex justify-center mb-6">
                   <div className="relative w-32 h-32 flex items-center justify-center">
                      {/* Círculo de progreso simplificado con CSS */}
                      <div className="absolute inset-0 rounded-full border-4 border-main"></div>
                      <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent -rotate-45"></div>
                      <p className="text-2xl font-black italic text-white tracking-tighter">70%</p>
                   </div>
                </div>
                <p className="text-[10px] font-bold text-text-muted uppercase text-center leading-relaxed">
                   Estás a <span className="text-white">RD$ 7,900</span> de alcanzar tu meta mensual de RD$ 50k
                </p>
             </div>
             <button className="w-full mt-6 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black italic py-3 rounded-xl text-[10px] uppercase transition-all">
                Configurar Meta
             </button>
          </Card>
        </div>

        {/* LISTADO DE TRANSACCIONES */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h4 className="text-xs font-black uppercase text-text-muted tracking-[0.2em] italic flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendarAlt} className="text-primary" /> Historial de Servicios
            </h4>
            <div className="flex gap-4">
               <button className="text-[10px] font-black text-text-muted hover:text-primary transition-colors uppercase flex items-center gap-2">
                  <FontAwesomeIcon icon={faFilter} size="xs" /> Filtrar
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <TransactionItem key={i} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

// COMPONENTES AUXILIARES
const Stat = ({ label, value, color, mini }) => (
  <div>
    <p className="text-[8px] font-black text-text-muted uppercase tracking-widest mb-1">{label}</p>
    <p className={`${mini ? 'text-lg' : 'text-2xl'} font-black italic ${color} uppercase`}>{value}</p>
  </div>
);

const TransactionItem = () => (
  <div className="group flex justify-between items-center p-5 bg-surface/40 border border-main rounded-2xl hover:bg-white/5 hover:border-primary/30 transition-all">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-bg border border-main flex items-center justify-center text-success group-hover:scale-110 transition-transform">
        <FontAwesomeIcon icon={faCheckCircle} />
      </div>
      <div>
        <p className="text-xs font-black text-white uppercase italic tracking-tight">Corte Master + Barba</p>
        <p className="text-[9px] font-bold text-text-muted uppercase tracking-tighter mt-0.5 font-mono">ID: #45920 • Ayer 14:20</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-black italic text-white text-lg leading-none">RD$ 750</p>
      <div className="flex items-center justify-end gap-1 mt-1">
         <span className="w-1 h-1 rounded-full bg-success"></span>
         <p className="text-[7px] font-black text-success uppercase italic">Comisión Pagada</p>
      </div>
    </div>
  </div>
);

export default BalanceView;