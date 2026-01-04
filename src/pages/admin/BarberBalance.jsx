import React, { useState } from 'react'
import AppointmentCard from '../../components/features/AppointmentCard'
import { APPOINTMENTS, BARBERS } from '../../utils/mockData'

const BarberAgenda = () => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [appointments, setAppointments] = useState(APPOINTMENTS)
  const [selectedBarber, setSelectedBarber] = useState(BARBERS[0])
  const [view, setView] = useState('day') // 'day' or 'week'

  // Filtrar citas del día seleccionado
  const filteredAppointments = appointments.filter(apt => 
    apt.date === selectedDate.toISOString().split('T')[0] &&
    apt.barberName === selectedBarber.name
  )

  // Ordenar por hora
  const sortedAppointments = [...filteredAppointments].sort((a, b) => 
    a.time.localeCompare(b.time)
  )

  const handleAction = (action, appointmentId) => {
    const newAppointments = [...appointments]
    const appointmentIndex = newAppointments.findIndex(apt => apt.id === appointmentId)
    
    if (appointmentIndex !== -1) {
      switch(action) {
        case 'confirm':
          newAppointments[appointmentIndex].status = 'confirmed'
          alert('✅ Cita confirmada')
          break
        case 'cancel':
          newAppointments[appointmentIndex].status = 'cancelled'
          newAppointments[appointmentIndex].payment = 'refunded'
          alert('❌ Cita cancelada')
          break
        case 'complete':
          newAppointments[appointmentIndex].status = 'completed'
          alert('✓ Cita completada')
          break
      }
      setAppointments(newAppointments)
    }
  }

  // Generar días de la semana
  const days = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    days.push(date)
  }

  // Horas del día
  const hours = Array.from({ length: 12 }, (_, i) => i + 9) // 9:00 - 20:00

  // Calcular estadísticas
  const todayStats = {
    total: filteredAppointments.length,
    completed: filteredAppointments.filter(a => a.status === 'completed').length,
    pending: filteredAppointments.filter(a => a.status === 'pending').length,
    revenue: filteredAppointments
      .filter(a => a.status === 'completed')
      .reduce((sum, apt) => sum + apt.price, 0)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Agenda del Barbero</h1>
              <p className="text-gray-600">Gestiona tus citas y horarios</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                className="input-field"
                value={selectedBarber.id}
                onChange={(e) => setSelectedBarber(BARBERS.find(b => b.id === e.target.value))}
              >
                {BARBERS.map(barber => (
                  <option key={barber.id} value={barber.id}>
                    {barber.name}
                  </option>
                ))}
              </select>
              
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setView('day')}
                  className={`px-4 py-2 ${view === 'day' ? 'bg-primary-600 text-white' : 'bg-white'}`}
                >
                  Día
                </button>
                <button
                  onClick={() => setView('week')}
                  className={`px-4 py-2 ${view === 'week' ? 'bg-primary-600 text-white' : 'bg-white'}`}
                >
                  Semana
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-gray-500">Citas Hoy</div>
              <div className="text-2xl font-bold">{todayStats.total}</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-gray-500">Completadas</div>
              <div className="text-2xl font-bold text-green-600">{todayStats.completed}</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-gray-500">Pendientes</div>
              <div className="text-2xl font-bold text-amber-600">{todayStats.pending}</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sm text-gray-500">Ingresos Hoy</div>
              <div className="text-2xl font-bold text-emerald-600">${todayStats.revenue}</div>
            </div>
          </div>
        </div>

        {/* Date Selector */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex overflow-x-auto gap-3 pb-4">
            {days.map((day, index) => {
              const isToday = index === 0
              const isSelected = day.toDateString() === selectedDate.toDateString()
              const dayNumber = day.getDate()
              const dayName = day.toLocaleDateString('es-ES', { weekday: 'short' })
              
              // Contar citas para este día
              const dayAppointments = appointments.filter(apt => 
                apt.date === day.toISOString().split('T')[0] &&
                apt.barberName === selectedBarber.name
              )
              
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(day)}
                  className={`flex-shrink-0 flex flex-col items-center w-24 p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : isToday
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-medium">{dayName}</div>
                  <div className="text-2xl font-bold my-2">{dayNumber}</div>
                  {dayAppointments.length > 0 && (
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      isSelected ? 'bg-primary-100' : 'bg-gray-100'
                    }`}>
                      {dayAppointments.length} citas
                    </div>
                  )}
                  {isToday && (
                    <div className="text-xs text-blue-600 mt-1">Hoy</div>
                  )}
                </button>
              )
            })}
          </div>
          
          <div className="flex items-center justify-between mt-6">
            <div className="text-gray-700">
              <span className="font-medium">{selectedBarber.name}</span>
              <span className="text-gray-500 ml-2">• {selectedDate.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  const date = new Date(selectedDate)
                  date.setDate(date.getDate() - 1)
                  setSelectedDate(date)
                }}
                className="btn-secondary px-3 py-1"
              >
                ← Ayer
              </button>
              <button
                onClick={() => setSelectedDate(new Date())}
                className="btn-secondary px-3 py-1"
              >
                Hoy
              </button>
              <button
                onClick={() => {
                  const date = new Date(selectedDate)
                  date.setDate(date.getDate() + 1)
                  setSelectedDate(date)
                }}
                className="btn-secondary px-3 py-1"
              >
                Mañana →
              </button>
            </div>
          </div>
        </div>

        {/* Calendar View */}
        {view === 'day' ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Timeline View */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Cronograma del Día
                </h3>
                
                <div className="relative">
                  {hours.map(hour => {
                    const hourStart = `${hour.toString().padStart(2, '0')}:00`
                    const hourEnd = `${hour.toString().padStart(2, '0')}:30`
                    
                    const appointmentsThisHour = sortedAppointments.filter(apt => {
                      const aptHour = parseInt(apt.time.split(':')[0])
                      return aptHour === hour
                    })
                    
                    return (
                      <div key={hour} className="flex border-b border-gray-200 last:border-b-0">
                        <div className="w-20 py-4 text-right pr-4">
                          <div className="text-gray-700 font-medium">{hourStart}</div>
                        </div>
                        
                        <div className="flex-1 py-4 pl-4 border-l border-gray-200 min-h-[80px]">
                          {appointmentsThisHour.map(apt => (
                            <div
                              key={apt.id}
                              className={`mb-2 p-3 rounded-lg border-l-4 ${
                                apt.status === 'completed' 
                                  ? 'bg-green-50 border-green-500'
                                  : apt.status === 'confirmed'
                                  ? 'bg-blue-50 border-blue-500'
                                  : apt.status === 'pending'
                                  ? 'bg-amber-50 border-amber-500'
                                  : 'bg-red-50 border-red-500'
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="font-medium">{apt.clientName}</div>
                                  <div className="text-sm text-gray-600">{apt.service}</div>
                                  <div className="text-xs text-gray-500">{apt.time} • ${apt.price}</div>
                                </div>
                                <div className={`text-xs px-2 py-1 rounded-full ${
                                  apt.status === 'completed' ? 'bg-green-100 text-green-800' :
                                  apt.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                  apt.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {apt.status}
                                </div>
                              </div>
                            </div>
                          ))}
                          
                          {appointmentsThisHour.length === 0 && (
                            <div className="text-gray-400 text-sm">
                              No hay citas programadas
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            
            {/* Appointments List */}
            <div>
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Citas del Día ({sortedAppointments.length})
                </h3>
                
                {sortedAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">📭</div>
                    <p className="text-gray-600">No hay citas para hoy</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {sortedAppointments.map(appointment => (
                      <div
                        key={appointment.id}
                        className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium">{appointment.clientName}</div>
                            <div className="text-sm text-gray-600">{appointment.service}</div>
                          </div>
                          <div className="text-lg font-bold text-green-600">
                            ${appointment.price}
                          </div>
                        </div>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <span className="mr-3">🕐 {appointment.time}</span>
                          <span>⏱️ {appointment.duration}min</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleAction('confirm', appointment.id)}
                            className="flex-1 btn-primary text-sm py-1"
                          >
                            Confirmar
                          </button>
                          <button
                            onClick={() => handleAction('complete', appointment.id)}
                            className="flex-1 btn-secondary text-sm py-1"
                          >
                            Completar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Quick Actions */}
              <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Acciones Rápidas</h4>
                <div className="space-y-3">
                  <button
                    onClick={() => alert('📧 Enviando recordatorios a clientes...')}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow"
                  >
                    <div className="flex items-center">
                      <span className="text-xl mr-3">📧</span>
                      <span>Enviar Recordatorios</span>
                    </div>
                    <span>→</span>
                  </button>
                  
                  <button
                    onClick={() => alert('📊 Generando reporte del día...')}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow"
                  >
                    <div className="flex items-center">
                      <span className="text-xl mr-3">📊</span>
                      <span>Reporte del Día</span>
                    </div>
                    <span>→</span>
                  </button>
                  
                  <button
                    onClick={() => alert('👥 Ver disponibilidad de la semana...')}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow"
                  >
                    <div className="flex items-center">
                      <span className="text-xl mr-3">📅</span>
                      <span>Disponibilidad</span>
                    </div>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Week View */
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Vista Semanal</h3>
            {/* Implement week view here */}
            <div className="text-center py-12 text-gray-500">
              Vista semanal - Implementación pendiente
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BarberAgenda