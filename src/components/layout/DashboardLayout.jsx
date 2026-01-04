import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChartPie, faCalendarAlt, faCut, faCog, faSignOutAlt } from '@fortawesome/free-solid-svg-icons'

const DashboardLayout = ({ children, user, activeTab, setActiveTab }) => {
  
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: faChartPie, roles: ['admin', 'barber'] },
    { id: 'appointments', label: 'Citas', icon: faCalendarAlt, roles: ['admin', 'barber', 'client'] },
    { id: 'barbers', label: 'Equipo', icon: faCut, roles: ['admin'] },
    { id: 'settings', label: 'Ajustes', icon: faCog, roles: ['admin', 'barber', 'client'] },
  ]

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role || 'client'))

  return (
    <div className="min-h-screen bg-bg text-text-main flex flex-col md:flex-row">
      
      {/* --- SIDEBAR (Solo Desktop) --- */}
      <aside className="hidden md:flex w-64 bg-surface border-r border-main flex-col sticky top-0 h-screen">
        <div className="p-6">
          <h2 className="text-xl font-black tracking-tighter text-primary italic">BARBER<span className="text-text-main">PRO</span></h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {filteredMenu.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-ui font-bold text-sm transition-all ${
                activeTab === item.id ? 'bg-primary text-bg' : 'hover:bg-white/5 text-text-muted'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-main">
          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-ui">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-xl border border-primary/30">
              {user?.avatar || '👤'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-black truncate">{user?.name || 'Usuario'}</p>
              <p className="text-[10px] text-text-muted uppercase tracking-widest">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main className="flex-1 overflow-x-hidden">
        {/* Header Superior (Desktop) */}
        <header className="hidden md:flex h-16 border-b border-main bg-surface/50 backdrop-blur items-center justify-between px-8 sticky top-0 z-40">
          <h3 className="font-bold capitalize">{activeTab}</h3>
          <button className="text-text-muted hover:text-error transition-colors">
            <FontAwesomeIcon icon={faSignOutAlt} />
          </button>
        </header>

        {/* El contenido de la página */}
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* --- BOTTOM NAV (Solo Mobile) --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-lg border-t border-main flex justify-around items-center py-3 z-50">
        {filteredMenu.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === item.id ? 'text-primary scale-110' : 'text-text-muted'
            }`}
          >
            <FontAwesomeIcon icon={item.icon} className="text-lg" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default DashboardLayout