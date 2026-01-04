import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faChartLine, faCalendarCheck, faUsers, 
  faCut, faCog, faSignOutAlt, faWallet, faCalendarDay, 
  faClock,
  faUserCircle
} from '@fortawesome/free-solid-svg-icons'

const MainLayout = ({ children, user }) => {
  const location = useLocation()

  // Definición de menú unificada
  const menuItems = [
    { id: 'dashboard', label: 'Inicio', path: '/admin', icon: faChartLine, roles: ['admin'] },
    { id: 'admin_agenda', label: 'Agenda', path: '/admin/agenda', icon: faCalendarCheck, roles: ['admin'] },
    { id: 'admin_settings', label: 'Ajustes', path: '/admin/settings', icon: faCog, roles: ['admin'] },
    
    // Rutas de Barbero (Ajustadas para coincidir con tu lógica de tabs o rutas reales)
    { id: 'barber_today', label: 'Hoy', path: '/barber', icon: faCalendarDay, roles: ['barber'] },
  { id: 'barber_agenda', label: 'Mi Agenda', path: '/barber/agenda', icon: faClock, roles: ['barber'] },
  { id: 'barber_balance', label: 'Mi Balance', path: '/barber/balance', icon: faWallet, roles: ['barber'] },
  { id: 'barber_settings', label: 'Perfil', path: '/barber/profile', icon: faUserCircle, roles: ['barber'] },
    
    { id: 'appointments', label: 'Mis Citas', path: '/appointments', icon: faCalendarCheck, roles: ['client'] },
    { id: 'book', label: 'Reservar', path: '/book', icon: faCut, roles: ['client'] },
    // { id: 'settings', label: 'Ajustes', path: '/settings', icon: faCog, roles: ['barber', 'client'] },
  ]

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role))

  const handleLogout = () => {
    localStorage.removeItem('barberUser')
    window.location.href = '/'
  }

  // Lógica de Título Dinámico
  const getHeaderTitle = () => {
    user?.role
    if (user?.role === 'barber') return "Mi Panel";
    if (user?.role === 'admin') return "Dashboard";
  }

  return (
    <div className="min-h-screen bg-bg text-text-main flex flex-col md:flex-row">
      
      {/* SIDEBAR DESKTOP */}
      <aside className="hidden md:flex w-72 bg-surface border-r border-main flex-col fixed top-0 left-0 h-screen z-40 pt-16">

        <nav className="flex-1 px-4 pt-6">
          {filteredMenu.map(item => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-black italic uppercase text-[11px] tracking-widest transition-all mb-2 ${
                  isActive ? 'bg-primary text-bg shadow-lg shadow-primary/20' : 'hover:bg-white/5 text-text-muted'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5 text-lg" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-6 border-t border-main bg-black/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl border-2 border-primary bg-bg flex items-center justify-center text-2xl shadow-lg">
              {user?.avatar || '🧔‍♂️'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-black italic text-white truncate text-sm uppercase">{user?.name}</p>
              <p className="text-[9px] uppercase text-primary font-black tracking-[0.2em]">{user?.role}</p>
            </div>
            <button onClick={handleLogout} className="w-10 h-10 rounded-xl hover:bg-error/10 text-text-muted hover:text-error transition-all">
              <FontAwesomeIcon icon={faSignOutAlt} />
            </button>
          </div>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 flex flex-col min-w-0 md:ml-72">
        <header className="hidden md:flex h-20 items-center justify-between px-10 bg-bg/50 backdrop-blur-md border-b border-main sticky top-0 z-30">
          <h2 className="text-xl font-black uppercase tracking-[0.3em] italic text-primary">
            {getHeaderTitle()}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-text-muted uppercase italic tracking-widest">{new Date().toLocaleDateString()}</span>
          </div>
        </header>

        <div className="p-4 md:p-10 pb-32 md:pb-10 max-w-[1400px] w-full mx-auto">
          {children}
        </div>
      </main>

      {/* BOTTOM NAV MOBILE */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-main flex justify-around items-center py-4 z-50 px-2 pb-[env(safe-area-inset-bottom,16px)]">
        {filteredMenu.slice(0, 4).map(item => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? 'text-primary scale-110' : 'text-text-muted opacity-60'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="text-xl" />
              <span className="text-[9px] font-black uppercase italic tracking-tighter">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default MainLayout