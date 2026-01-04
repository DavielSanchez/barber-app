import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faScissors, faSignInAlt, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { faGoogle } from '@fortawesome/free-brands-svg-icons'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { motion } from 'framer-motion' // Para el toque moderno

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const role = email.includes('admin') ? 'admin' : email.includes('barber') ? 'barber' : 'client'
    onLogin({ name: email.split('@')[0] || 'Usuario', role, avatar: '👤' })
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg relative overflow-hidden">
      
      {/* Decoración de fondo para coherencia con la landing */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-primary/10 blur-[120px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[450px] z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-block p-6 rounded-full bg-surface border border-main mb-6 shadow-2xl text-primary ring-4 ring-primary/10">
            <FontAwesomeIcon icon={faScissors} size="3x" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter mb-2 italic uppercase text-white">
            Barber<span className="text-primary">Pro</span>
          </h1>
          <p className="text-text-muted text-sm px-10 leading-relaxed font-bold uppercase italic tracking-widest opacity-70">
            Acceso al Sistema Master
          </p>
        </div>

        <Card className="bg-surface/60 backdrop-blur-md border-main p-8 shadow-2xl">
          <div className="flex gap-4 mb-8">
            {['INGRESO', 'REGISTRO'].map((tab, idx) => (
              <button 
                key={tab}
                onClick={() => setIsLogin(idx === 0)}
                className={`flex-1 pb-3 text-[10px] font-black tracking-[0.2em] transition-all border-b-2 ${
                  (idx === 0 && isLogin) || (idx === 1 && !isLogin) 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-text-muted opacity-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="Email" 
              type="email" 
              placeholder="nombre@barber.com" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
            <Input 
              label="Contraseña" 
              type="password" 
              placeholder="••••••••" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
            
            <div className="pt-4">
              <Button type="submit" className={`w-full ${ email && password != '' ? 'font-black text-black bg-primary hover:bg-surface hover:text-primary hover:border hover:border-primary' : 'font-white bg-surface text-gray-500' } italic text-[11px] tracking-widest py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all`}>
                <FontAwesomeIcon icon={isLogin ? faSignInAlt : faUserPlus} className="mr-2" />
                {isLogin ? 'INICIAR SESIÓN' : 'CREAR CUENTA'}
              </Button>
            </div>
          </form>

          <div className="mt-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-main"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em] font-black text-text-muted">
                <span className="bg-surface px-4">O continúa con</span>
              </div>
            </div>
            
            <div className="flex justify-center">
              <button className="py-4 px-10 border border-main rounded-2xl bg-white/5 hover:border-primary hover:text-primary transition-all group flex items-center justify-center gap-3 w-full">
                <FontAwesomeIcon icon={faGoogle} className="text-lg" />
                <span className="text-[10px] font-black uppercase tracking-widest">Google Account</span>
              </button>
            </div>
          </div>
        </Card>

        <p className="mt-8 text-center text-[9px] font-black uppercase tracking-[0.3em] text-text-muted italic">
          Protección de datos nivel <span className="text-primary">Master</span>
        </p>
      </motion.div>
    </div>
  )
}

export default Auth;