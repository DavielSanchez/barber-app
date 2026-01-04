import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faChartPie, faUsers, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

const features = [
  {
    title: "Agenda Inteligente",
    desc: "Optimización de turnos basada en IA.",
    icon: faCalendarAlt,
    className: "md:col-span-2 md:row-span-2 bg-surface",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Analíticas",
    desc: "Control total de ingresos.",
    icon: faChartPie,
    className: "bg-primary text-bg",
    img: null
  },
  {
    title: "Gestión de Staff",
    desc: "Mide el rendimiento de tu equipo.",
    icon: faUsers,
    className: "bg-surface",
    img: null
  },
  {
    title: "Seguridad Master",
    desc: "Tus datos protegidos con encriptación militar.",
    icon: faShieldAlt,
    className: "md:col-span-2 bg-[#1A1A1A]",
    img: null
  }
];

const BentoFeatures = () => (
  <section className="py-32 px-6 max-w-7xl mx-auto" id='features'>
    <div className="mb-20 text-center">
      <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
        PODER <span className="text-primary">ABSOLUTO</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
      {features.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`rounded-[2.5rem] p-10 relative overflow-hidden group border border-white/5 ${f.className}`}
        >
          {f.img && (
            <img src={f.img} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" alt="bg" />
          )}
          <div className="relative z-10 h-full flex flex-col justify-between">
            <FontAwesomeIcon icon={f.icon} className="text-3xl mb-4" />
            <div>
              <h3 className="text-2xl font-black italic uppercase mb-2 leading-none">{f.title}</h3>
              <p className="text-[10px] font-bold uppercase opacity-60 tracking-widest">{f.desc}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default BentoFeatures;