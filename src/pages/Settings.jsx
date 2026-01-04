import React from 'react'
import MainLayout from '../layouts/MainLayout'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell, faLock, faUserCircle, faPalette } from '@fortawesome/free-solid-svg-icons'

const Settings = ({ user }) => {
  return (
    <MainLayout user={user}>
      <div className="animate-in fade-in duration-500 max-w-3xl mx-auto">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-10 text-white">Configuración</h2>
        
        <div className="space-y-6">
          <SettingsItem icon={faUserCircle} title="Perfil" desc="Cambia tu nombre, email y foto de perfil" />
          <SettingsItem icon={faBell} title="Notificaciones" desc="Gestiona avisos de citas por WhatsApp/Email" />
          <SettingsItem icon={faPalette} title="Apariencia" desc="Cambiar entre modo oscuro y modo barbero" />
          <SettingsItem icon={faLock} title="Seguridad" desc="Actualizar contraseña y sesiones activas" />
          
          <div className="pt-10">
            <Button className="w-full h-14 bg-white/5 border-main text-text-muted hover:border-error hover:text-error transition-all font-black uppercase italic tracking-widest">
              Cerrar Sesión Globalmente
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

const SettingsItem = ({ icon, title, desc }) => (
  <Card className="flex items-center gap-6 group hover:border-primary/50 cursor-pointer transition-all">
    <div className="w-14 h-14 bg-surface rounded-ui flex items-center justify-center text-2xl border border-main group-hover:bg-primary group-hover:text-bg transition-all duration-300">
      <FontAwesomeIcon icon={icon} />
    </div>
    <div>
      <h4 className="font-black uppercase italic text-sm">{title}</h4>
      <p className="text-xs text-text-muted font-bold">{desc}</p>
    </div>
  </Card>
)

export default Settings