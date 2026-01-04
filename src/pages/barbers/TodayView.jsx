import React from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faScissors, faStar, faClock, faCheckDouble, faWallet } from "@fortawesome/free-solid-svg-icons";
import MainLayout from "../../components/layout/MainLayout";

const TodayView = ({ user }) => {
  return (
    <MainLayout user={user}>
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700">
        
        {/* TITULAR DINÁMICO (Visible solo en desktop para dar contexto) */}
        <div className="hidden md:block mb-8">
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            RESUMEN DE <span className="text-primary">OPERACIONES</span>
          </h1>
          <p className="text-text-muted font-bold text-xs uppercase tracking-[0.3em] mt-2">
            Gestiona tus citas y rendimiento de hoy
          </p>
        </div>

        {/* CONTENEDOR PRINCIPAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUMNA IZQUIERDA: KPIs Y PRÓXIMA CITA (8 columnas en LG) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* KPI RÁPIDOS EN GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SummaryCard 
                label="Citas Hoy" 
                value="12" 
                sub="8 Completadas" 
                icon={faCheckDouble}
              />
              <SummaryCard 
                label="Ganancia Bruta" 
                value="RD$ 4,250" 
                sub="Comisión 70%" 
                icon={faWallet}
                isPrimary
              />
              <SummaryCard 
                label="Tu Calificación" 
                value="4.9" 
                sub="15 Reseñas" 
                icon={faStar}
              />
            </div>

            {/* PRÓXIMA CITA DESTACADA (FORMATO PANORÁMICO) */}
            <Card className="p-8 border-primary bg-primary/5 relative overflow-hidden group border-2">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <FontAwesomeIcon icon={faScissors} size="8x" />
              </div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                  <div>
                    <span className="bg-primary text-bg text-[10px] font-black px-4 py-1.5 rounded-full uppercase italic tracking-widest">
                      Siguiente en turno
                    </span>
                    <h3 className="text-5xl font-black italic uppercase mt-4 text-white tracking-tighter">
                      14:30 <span className="text-primary text-2xl ml-2">PM</span>
                    </h3>
                  </div>
                  <div className="bg-bg/40 backdrop-blur-md p-4 rounded-2xl border border-white/5 inline-block">
                     <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Tiempo estimado</p>
                     <p className="text-xl font-black italic text-white">45 MINUTOS</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-10">
                  <p className="font-black text-3xl md:text-4xl uppercase italic text-white leading-none">Skin Fade + Barba</p>
                  <p className="text-text-muted font-bold text-sm md:text-base uppercase tracking-widest flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    Cliente: Carlos Ruiz
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button className="bg-white text-bg font-black italic py-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-primary transition-all text-lg active:scale-95 shadow-xl">
                    COMENZAR SERVICIO <FontAwesomeIcon icon={faArrowRight} />
                  </Button>
                  <Button className="bg-surface border border-main text-white font-black italic py-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
                    VER DETALLES
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* COLUMNA DERECHA: ACTIVIDAD RECIENTE (4 columnas en LG) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-surface/50 border border-main rounded-[32px] p-6 h-full flex flex-col">
              <div className="flex items-center justify-between border-b border-main pb-4 mb-6">
                <h4 className="text-xs font-black uppercase text-text-muted tracking-[0.2em] italic">Actividad Reciente</h4>
                <FontAwesomeIcon icon={faClock} className="text-primary text-xs" />
              </div>
              
              <div className="space-y-4 flex-1">
                <RecentItem time="12:00 PM" client="Mario Bros" service="Corte Clásico" price="600" isFirst />
                <RecentItem time="11:00 AM" client="Luigi B." service="Barba Pro" price="400" />
                <RecentItem time="10:15 AM" client="Wario G." service="Corte + Color" price="1,200" />
              </div>

              <Button className="w-full mt-6 bg-transparent border border-main/50 text-text-muted font-black italic py-4 rounded-xl text-[10px] uppercase hover:text-white hover:border-white transition-all">
                Ver historial completo
              </Button>
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};

// COMPONENTES AUXILIARES OPTIMIZADOS
const SummaryCard = ({ label, value, sub, icon, isPrimary }) => (
  <Card className={`p-6 border-main transition-all hover:border-primary/50 group ${isPrimary ? 'bg-primary/5 border-primary/20' : 'bg-surface'}`}>
    <div className="flex justify-between items-start mb-4">
      <p className="text-[10px] font-black text-text-muted uppercase italic tracking-widest group-hover:text-primary transition-colors">{label}</p>
      <FontAwesomeIcon icon={icon} className={`${isPrimary ? 'text-primary' : 'text-main'} text-sm`} />
    </div>
    <p className={`text-3xl font-black italic uppercase tracking-tighter ${isPrimary ? 'text-primary' : 'text-white'}`}>{value}</p>
    <p className="text-[9px] font-bold text-text-muted uppercase mt-2 italic">{sub}</p>
  </Card>
);

const RecentItem = ({ time, client, service, price, isFirst }) => (
  <div className={`flex justify-between items-center p-4 rounded-2xl transition-all border ${isFirst ? 'bg-white/5 border-white/10 shadow-lg scale-[1.02]' : 'bg-transparent border-transparent hover:bg-white/5 hover:border-main'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black italic text-xs ${isFirst ? 'bg-primary text-bg' : 'bg-surface border border-main text-text-muted'}`}>
        {time.split(':')[0]}
      </div>
      <div>
        <p className="text-xs font-black text-white italic uppercase">{client}</p>
        <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest mt-0.5">{service}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-black italic text-white text-sm">RD$ {price}</p>
      <p className="text-[8px] font-bold text-success uppercase">Pagado</p>
    </div>
  </div>
);

export default TodayView;