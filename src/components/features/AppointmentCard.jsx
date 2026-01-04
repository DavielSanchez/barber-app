import React from 'react'

const AppointmentCard = ({ appointment, onAction, isBarberView = false }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-amber-100 text-amber-800',
      confirmed: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getPaymentColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      paid: 'bg-green-100 text-green-800',
      refunded: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4 hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`badge ${getStatusColor(appointment.status)}`}>
              {appointment.status === 'pending' && '⏳ Pendiente'}
              {appointment.status === 'confirmed' && '✅ Confirmada'}
              {appointment.status === 'completed' && '✓ Completada'}
              {appointment.status === 'cancelled' && '✗ Cancelada'}
            </span>
            
            <span className={`badge ${getPaymentColor(appointment.payment)}`}>
              {appointment.payment === 'pending' && '💳 Pendiente'}
              {appointment.payment === 'paid' && '💰 Pagado'}
              {appointment.payment === 'refunded' && '↩️ Reembolsado'}
            </span>
            
            <span className="text-2xl font-bold text-green-600">
              ${appointment.price}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">{appointment.service}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center text-gray-600">
                <span className="w-6">👤</span>
                <span className="ml-2">
                  {isBarberView ? `Cliente: ${appointment.clientName}` : `Barbero: ${appointment.barberName}`}
                </span>
              </div>
              <div className="flex items-center text-gray-600">
                <span className="w-6">📅</span>
                <span className="ml-2">{appointment.date}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center text-gray-600">
                <span className="w-6">⏰</span>
                <span className="ml-2">{appointment.time}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <span className="w-6">⏱️</span>
                <span className="ml-2">{appointment.duration} minutos</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 min-w-[160px]">
          {appointment.status === 'pending' && (
            <>
              <button 
                onClick={() => onAction('confirm', appointment.id)}
                className="btn-primary w-full"
              >
                Confirmar
              </button>
              <button 
                onClick={() => onAction('cancel', appointment.id)}
                className="btn-secondary w-full text-red-600 border-red-200 hover:bg-red-50"
              >
                Cancelar
              </button>
            </>
          )}
          
          {appointment.status === 'confirmed' && (
            <button 
              onClick={() => onAction('complete', appointment.id)}
              className="btn-primary w-full bg-green-600 hover:bg-green-700"
            >
              Marcar Completado
            </button>
          )}
          
          {appointment.status === 'completed' && appointment.payment === 'pending' && (
            <button 
              onClick={() => onAction('pay', appointment.id)}
              className="btn-primary w-full bg-purple-600 hover:bg-purple-700"
            >
              💳 Pagar
            </button>
          )}
          
          {appointment.status === 'cancelled' && (
            <button 
              onClick={() => onAction('reschedule', appointment.id)}
              className="btn-secondary w-full"
            >
              Reprogramar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AppointmentCard