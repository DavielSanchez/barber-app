import React, { useState } from 'react'
import { APPOINTMENTS } from '../utils/mockData'

const PaymentPage = () => {
  const [payments] = useState([
    { id: '1', appointmentId: '1', amount: 200, method: 'cash', status: 'paid', date: '2024-12-15' },
    { id: '2', appointmentId: '2', amount: 250, method: 'card', status: 'pending', date: '2024-12-15' },
    { id: '3', appointmentId: '3', amount: 150, method: 'transfer', status: 'paid', date: '2024-12-14' },
    { id: '4', appointmentId: '4', amount: 300, method: 'cash', status: 'paid', date: '2024-12-13' },
    { id: '5', appointmentId: '5', amount: 120, method: 'card', status: 'refunded', date: '2024-12-12' }
  ])

  const [selectedPayment, setSelectedPayment] = useState(null)

  const getAppointmentDetails = (appointmentId) => {
    return APPOINTMENTS.find(a => a.id === appointmentId)
  }

  const handlePay = (paymentId) => {
    alert(`💰 Simulando pago de $${payments.find(p => p.id === paymentId)?.amount}\n\n🔗 URL REAL: POST /api/payments/${paymentId}/pay`)
  }

  const handleRefund = (paymentId) => {
    alert(`↩️ Simulando reembolso\n\n🔗 URL REAL: POST /api/payments/${paymentId}/refund`)
  }

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
  const refundedAmount = payments.filter(p => p.status === 'refunded').reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Pagos</h1>
          <p className="text-gray-600">Gestiona tus transacciones y métodos de pago</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total Pagado</div>
                <div className="text-3xl font-bold text-gray-900">${totalPaid}</div>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Pendiente</div>
                <div className="text-3xl font-bold text-gray-900">${pendingAmount}</div>
              </div>
              <div className="text-4xl">⏳</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Reembolsado</div>
                <div className="text-3xl font-bold text-gray-900">${refundedAmount}</div>
              </div>
              <div className="text-4xl">↩️</div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">💳 Métodos de Pago</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-gray-200 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">💵</div>
              <div className="font-semibold mb-2">Efectivo</div>
              <div className="text-sm text-gray-600">Paga en establecimiento</div>
            </div>
            
            <div className="border-2 border-gray-200 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">💳</div>
              <div className="font-semibold mb-2">Tarjeta Crédito/Débito</div>
              <div className="text-sm text-gray-600">Visa, Mastercard, Amex</div>
            </div>
            
            <div className="border-2 border-gray-200 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">📱</div>
              <div className="font-semibold mb-2">Transferencia</div>
              <div className="text-sm text-gray-600">SPEI, PayPal</div>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Historial de Pagos</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cita
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monto
                  </th>
                  <th className="px 6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Método
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {payments.map(payment => {
                  const appointment = getAppointmentDetails(payment.appointmentId)
                  
                  return (
                    <tr 
                      key={payment.id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedPayment(payment)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">
                          {appointment?.service || 'Servicio no encontrado'}
                        </div>
                        <div className="text-sm text-gray-500">
                          {appointment?.barberName}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{payment.date}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-lg font-bold text-gray-900">
                          ${payment.amount}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="mr-2">
                            {payment.method === 'cash' && '💵'}
                            {payment.method === 'card' && '💳'}
                            {payment.method === 'transfer' && '📱'}
                          </span>
                          <span className="capitalize">{payment.method}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          payment.status === 'paid' 
                            ? 'bg-green-100 text-green-800'
                            : payment.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {payment.status === 'paid' && 'Pagado'}
                          {payment.status === 'pending' && 'Pendiente'}
                          {payment.status === 'refunded' && 'Reembolsado'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          {payment.status === 'pending' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handlePay(payment.id)
                              }}
                              className="btn-primary text-sm px-3 py-1"
                            >
                              Pagar
                            </button>
                          )}
                          
                          {payment.status === 'paid' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRefund(payment.id)
                              }}
                              className="btn-secondary text-sm px-3 py-1 text-red-600 border-red-200 hover:bg-red-50"
                            >
                              Reembolsar
                            </button>
                          )}
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              alert(`📄 Descargando recibo de pago ${payment.id}`)
                            }}
                            className="btn-secondary text-sm px-3 py-1"
                          >
                            Recibo
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Details Modal */}
        {selectedPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Detalles del Pago</h3>
                <button
                  onClick={() => setSelectedPayment(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">ID de Transacción:</span>
                  <span className="font-medium">{selectedPayment.id}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Monto:</span>
                  <span className="text-2xl font-bold text-green-600">
                    ${selectedPayment.amount}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Método:</span>
                  <span className="font-medium capitalize">{selectedPayment.method}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Estado:</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    selectedPayment.status === 'paid' 
                      ? 'bg-green-100 text-green-800'
                      : selectedPayment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedPayment.status}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha:</span>
                  <span className="font-medium">{selectedPayment.date}</span>
                </div>
                
                {getAppointmentDetails(selectedPayment.appointmentId) && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Información de la Cita</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Servicio:</span>
                        <span>{getAppointmentDetails(selectedPayment.appointmentId).service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Barbero:</span>
                        <span>{getAppointmentDetails(selectedPayment.appointmentId).barberName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fecha Cita:</span>
                        <span>{getAppointmentDetails(selectedPayment.appointmentId).date}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="mt-8 flex space-x-4">
                  <button
                    onClick={() => {
                      alert('📧 Comprobante enviado por email')
                      setSelectedPayment(null)
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Enviar por Email
                  </button>
                  <button
                    onClick={() => {
                      alert('📄 Descargando comprobante')
                      setSelectedPayment(null)
                    }}
                    className="flex-1 btn-primary"
                  >
                    Descargar PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentPage