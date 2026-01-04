import React, { useState } from 'react';
import { BARBERS, SERVICES, APPOINTMENTS } from '../utils/mockData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, faChevronRight, faCheck, faStar, 
  faCircleNotch, faReceipt, faClock, faCalendarAlt,
  faUserCircle, faScissors, faCheckCircle
} from '@fortawesome/free-solid-svg-icons';

const BookAppointment = () => {
  const [step, setStep] = useState(1);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Simulación de slots ocupados
  const busySlots = selectedBarber ? APPOINTMENTS
    .filter(apt => 
      apt.barberName === selectedBarber.name && 
      apt.date === selectedDate.toISOString().split('T')[0]
    )
    .map(apt => apt.time) : [];

  // Acción Principal del Botón
  const handleAction = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      confirmBooking();
    }
  };

  const confirmBooking = () => {
    setIsBooking(true);
    // Simular pegada a API
    setTimeout(() => {
      setIsBooking(false);
      setIsSuccess(true);
      // Redirigir después de 3 segundos de éxito
      setTimeout(() => {
        window.location.href = '/me'; // O la ruta de "Mis Citas"
      }, 3000);
    }, 2000);
  };

  const canContinue = () => {
    if (step === 1) return !!selectedBarber;
    if (step === 2) return !!selectedService;
    if (step === 3) return !!selectedTime;
    return false;
  };

  // PANTALLA DE ÉXITO FINAL
  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/30">
            <FontAwesomeIcon icon={faCheckCircle} size="3x" />
          </div>
          <h2 className="text-5xl font-black italic uppercase italic tracking-tighter">¡Cita Confirmada!</h2>
          <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-xs">Preparando tu lugar con {selectedBarber?.name}...</p>
          <div className="pt-8">
            <div className="inline-block px-8 py-4 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
              Redirigiendo a tus citas
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-bg">
      
      {/* HEADER DE NAVEGACIÓN */}
      <nav className="sticky top-0 z-[100] bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : window.history.back()}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-primary transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform" /> Volver
          </button>
          
          <div className="flex gap-4 items-center">
            {[1, 2, 3].map((num) => (
              <div key={num} className={`w-2 h-2 rounded-full transition-all duration-500 ${step >= num ? 'bg-primary w-6' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-8">
            {step === 1 && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <header className="mb-12">
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic block mb-2">Paso 01</span>
                  <h2 className="text-5xl font-black italic uppercase tracking-tighter">Elige a tu Profesional</h2>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {BARBERS.map(barber => (
                    <div 
                      key={barber.id}
                      onClick={() => setSelectedBarber(barber)}
                      className={`relative p-8 rounded-[2rem] border-2 cursor-pointer transition-all ${
                        selectedBarber?.id === barber.id ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-6">
                        <div className="text-4xl">{barber.avatar}</div>
                        <div>
                          <h3 className="text-xl font-black italic uppercase tracking-tighter">{barber.name}</h3>
                          <div className="flex items-center gap-1 text-primary text-[10px] mt-1">
                            <FontAwesomeIcon icon={faStar} /> <span className="font-black">{barber.rating}</span>
                          </div>
                        </div>
                      </div>
                      {selectedBarber?.id === barber.id && <FontAwesomeIcon icon={faCheck} className="absolute top-8 right-8 text-primary" />}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <header className="mb-12">
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic block mb-2">Paso 02</span>
                  <h2 className="text-5xl font-black italic uppercase tracking-tighter">Servicio</h2>
                </header>
                <div className="space-y-4">
                  {SERVICES.map(service => (
                    <div 
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`flex justify-between items-center p-8 rounded-[2rem] border-2 cursor-pointer transition-all ${
                        selectedService?.id === service.id ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/[0.02]'
                      }`}
                    >
                      <h3 className="text-lg font-black italic uppercase tracking-tighter">{service.name}</h3>
                      <div className="text-2xl font-black text-primary">RD${service.price}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <header className="mb-12">
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic block mb-2">Paso 03</span>
                  <h2 className="text-5xl font-black italic uppercase tracking-tighter">Horario</h2>
                </header>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'].map(time => {
                    const isBusy = busySlots.includes(time);
                    return (
                      <button
                        key={time}
                        disabled={isBusy}
                        onClick={() => setSelectedTime(time)}
                        className={`py-8 rounded-[2rem] font-black italic border-2 transition-all ${
                          selectedTime === time ? 'bg-primary text-bg border-primary' : 'bg-white/[0.02] border-white/5'
                        } ${isBusy ? 'opacity-20 line-through' : ''}`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="p-10 rounded-[3rem] bg-[#111] border border-white/10 shadow-2xl">
              <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                <FontAwesomeIcon icon={faReceipt} className="text-primary text-xl" />
                <h3 className="text-lg font-black uppercase italic tracking-tighter">Tu Ticket</h3>
              </div>
              
              <div className="space-y-8 mb-10">
                <SummaryItem icon={faUserCircle} label="Barbero" value={selectedBarber?.name} />
                <SummaryItem icon={faScissors} label="Servicio" value={selectedService?.name} />
                <SummaryItem icon={faClock} label="Horario" value={selectedTime} highlight />
              </div>

              <div className="pt-8 border-t border-white/5">
                <div className="flex justify-between items-center mb-10">
                  <span className="font-black text-[10px] uppercase text-white/40">Total</span>
                  <span className="text-3xl font-black italic text-primary">RD${selectedService?.price || '0'}</span>
                </div>
                
                <button 
                  disabled={!canContinue() || isBooking}
                  onClick={handleAction}
                  className={`w-full py-6 rounded-2xl font-black uppercase italic text-[11px] tracking-[0.3em] transition-all flex items-center justify-center gap-4 ${
                    !canContinue() ? 'bg-white/5 text-white/20' : 'bg-primary text-bg hover:scale-105 shadow-xl shadow-primary/20'
                  }`}
                >
                  {isBooking ? (
                    <FontAwesomeIcon icon={faCircleNotch} spin className="text-lg" />
                  ) : (
                    <>
                      {step === 3 ? 'Confirmar Reserva' : 'Siguiente Paso'} 
                      <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

const SummaryItem = ({ icon, label, value, highlight }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center gap-2 opacity-30">
      <FontAwesomeIcon icon={icon} className="text-[8px]" />
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <p className={`font-black uppercase italic tracking-widest ${highlight ? 'text-primary' : 'text-white/80'}`}>
      {value || '---'}
    </p>
  </div>
);

export default BookAppointment;