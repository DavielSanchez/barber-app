import React from 'react'

const BarberCard = ({ barber, selected, onSelect }) => {
  return (
    <div 
      className={`card cursor-pointer transition-all duration-300 hover:shadow-lg ${
        selected 
          ? 'ring-2 ring-primary-500 ring-offset-2 transform scale-[1.02]' 
          : 'hover:border-primary-300'
      }`}
      onClick={() => onSelect(barber)}
    >
      <div className="flex items-start space-x-4">
        <div className="text-4xl bg-gray-100 p-3 rounded-full">
          {barber.avatar}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{barber.name}</h3>
              <p className="text-primary-600 font-medium">{barber.specialty}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center text-amber-500">
                <span className="text-lg">★</span>
                <span className="font-bold ml-1">{barber.rating}</span>
              </div>
              <div className="text-2xl font-bold text-green-600 mt-1">
                ${barber.price}
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 mt-2 text-sm">{barber.bio}</p>
          
          <div className="mt-4">
            <div className="text-sm font-medium text-gray-500 mb-2">Servicios:</div>
            <div className="flex flex-wrap gap-2">
              {barber.services.map((service, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                barber.available 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {barber.available ? '✅ Disponible' : '⏸️ No disponible'}
              </span>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                Ver perfil →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BarberCard