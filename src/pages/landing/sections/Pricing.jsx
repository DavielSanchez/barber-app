import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

const plans = [
  {
    name: "Barber Solo",
    price: "29",
    features: ["1 Barbero", "Agenda Ilimitada", "Recordatorios SMS", "Soporte Mail"],
    featured: false
  },
  {
    name: "Shop Empire",
    price: "79",
    features: ["Staff Ilimitado", "Reportes PDF Master", "Analíticas en Tiempo Real", "Soporte VIP 24/7"],
    featured: true
  },
  {
    name: "Enterprise",
    price: "199",
    features: ["Multi-sucursal", "API Access", "App Personalizada", "Account Manager"],
    featured: false
  }
];

const Pricing = () => (
  <section id="pricing" className="py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">Planes de <span className="text-primary">Poder</span></h2>
        <p className="text-text-muted font-bold uppercase tracking-widest text-xs italic">Sin contratos ocultos. Escala cuando estés listo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className={`p-10 rounded-[3rem] border transition-all duration-500 ${
              plan.featured ? 'bg-primary border-primary shadow-2xl shadow-primary/20 scale-105' : 'bg-surface border-white/5'
            }`}
          >
            <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-8 ${plan.featured ? 'text-bg' : 'text-primary'}`}>
              Plan {plan.name}
            </p>
            <div className={`text-6xl font-black italic mb-10 ${plan.featured ? 'text-bg' : 'text-white'}`}>
              ${plan.price}<span className="text-xl">/mo</span>
            </div>
            <ul className="space-y-4 mb-12">
              {plan.features.map((f, idx) => (
                <li key={idx} className={`flex items-center gap-3 text-[10px] font-black uppercase italic ${plan.featured ? 'text-bg/80' : 'text-text-muted'}`}>
                  <FontAwesomeIcon icon={faCheckCircle} className={plan.featured ? 'text-bg' : 'text-primary'} />
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-5 rounded-2xl font-black italic uppercase text-[10px] tracking-widest transition-all ${
              plan.featured ? 'bg-bg text-white hover:bg-black' : 'bg-white text-bg hover:bg-primary'
            }`}>
              Seleccionar Plan
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;