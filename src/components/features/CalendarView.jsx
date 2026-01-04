import React from 'react'
import { TIME_SLOTS } from '../../utils/mockData'

const CalendarView = ({ selectedDate, onDateChange, onTimeSelect, busySlots = [] }) => {
  const days = []
  const today = new Date()
  
  // Generar 7 días desde hoy
  for (let i = 0; i < 7; i++) {
    const date = new Date()
    date.setDate(today.getDate() + i)
    days.push(date)
  }

  const formatDate = (date) => {
    return date.toISOString().split('T')[0]
  }

  const formatDayName = (date) => {
    const options = { weekday: 'short' }
    return date.toLocaleDateString('es-ES', options)
  }

  const isBusySlot = (time) => {
    return busySlots.includes(time)
  }

  return (
    <div className="space-y-6">
      {/* Selector de días */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Selecciona un día</h3>
        <div className="flex overflow-x-auto gap-3 pb-4">
          {days.map((day, index) => {
            const isToday = index === 0
            const isSelected = formatDate(day) === formatDate(selectedDate)
            const dayNumber = day.getDate()
            const dayName = formatDayName(day)
            
            return (
              <button
                key={index}
                onClick={() => onDateChange(day)}
                className={`flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : isToday
                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <div className="text-sm font-medium">{dayName}</div>
                <div className="text-2xl font-bold mt-1">{dayNumber}</div>
                {isToday && (
                  <div className="text-xs mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                    Hoy
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Horarios */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Horarios disponibles</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {TIME_SLOTS.map((time) => {
            const isBusy = isBusySlot(time)
            
            return (
              <button
                key={time}
                onClick={() => !isBusy && onTimeSelect(time)}
                disabled={isBusy}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                  isBusy
                    ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-primary-500 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                <span className="text-lg font-medium">{time}</span>
                {isBusy && (
                  <span className="text-xs text-red-500 mt-1">Ocupado</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Leyenda */}
      <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2 border-gray-200 bg-white"></div>
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2 border-gray-200 bg-gray-100"></div>
          <span>Ocupado</span>
        </div>
      </div>
    </div>
  )
}

export default CalendarView