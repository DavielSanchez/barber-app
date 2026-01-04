import React from 'react'
import MainLayout from '../../components/layout/MainLayout'
import { Card } from '../../components/ui/Card'
import { APPOINTMENTS } from '../../utils/mockData'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDay, faClock, faUser, faCut } from '@fortawesome/free-solid-svg-icons'

const BarberAgenda = ({ user }) => {
  return (
    <MainLayout user={user}>
      <div className="animate-in fade-in duration-500">
        <div className="mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase">Agenda <span className="text-primary">Global</span></h2>
          <p className="text-text-muted text-xs font-bold uppercase tracking-widest mt-1">Control de turnos del día</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {APPOINTMENTS.map((apt, i) => (
            <Card key={i} className="group hover:border-primary/50 transition-all p-0 overflow-hidden">
              <div className="flex flex-col md:flex-row">
                {/* Hora - Destacada en PC */}
                <div className="bg-white/5 md:w-32 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-main">
                  <span className="text-2xl font-black text-primary">{apt.time}</span>
                  <span className="text-[10px] font-bold text-text-muted uppercase italic">Hoy</span>
                </div>
                
                {/* Info de la cita */}
                <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-surface border border-main flex items-center justify-center text-xl">👤</div>
                    <div>
                      <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Cliente</p>
                      <p className="font-bold text-lg italic uppercase">{apt.customerName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary italic font-black">
                      <FontAwesomeIcon icon={faCut} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Servicio</p>
                      <p className="font-bold text-sm uppercase">Corte + Barba Premium</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:justify-end">
                    <div className="text-right">
                      <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Barbero</p>
                      <p className="font-bold text-sm uppercase text-primary">{apt.barberName}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

export default BarberAgenda