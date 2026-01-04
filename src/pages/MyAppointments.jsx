import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCalendarAlt, faClock, faUserTie, faCut, 
  faTimes, faChevronLeft, faHistory, faMapMarkerAlt,
  faArrowRight, faCheckCircle
} from '@fortawesome/free-solid-svg-icons';

// --- IMPORTACIÓN CORREGIDA ---
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const MyAppointments = () => {
  const activeAppointment = {
    day: "24", month: "Octubre", year: "2024", time: "15:30",
    service: "Corte Pro", barber: "Marco Rossi", price: "1,500",
    location: "Sede Central Elite"
  };

  const historyData = [
    { date: "12 Sep 2024", service: "Limpieza Facial", barber: "Luca M.", price: "1,500" },
    { date: "05 Ago 2024", service: "Corte de Autor", barber: "Marco Rossi", price: "2,000" },
    { date: "20 Jul 2024", service: "Barba Real", barber: "Marco Rossi", price: "800" },
  ];

  // --- FUNCIÓN PDF MEJORADA ---
  const generatePDFReport = () => {
    try {
      // 1. Inicializar documento
      const doc = new jsPDF();
      const gold = [196, 160, 82]; 

      // 2. Cabecera Estética
      doc.setFillColor(5, 5, 5);
      doc.rect(0, 0, 210, 45, 'F');
      
      doc.setTextColor(196, 160, 82);
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text("ELITE BARBERÍA", 20, 25);
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.text("REPORTE EXCLUSIVO DE SERVICIOS - 2024", 20, 35);

      // 3. Preparar datos para la tabla
      const columns = ["FECHA", "SERVICIO", "BARBERO", "MONTO"];
      const rows = historyData.map(item => [
        item.date, 
        item.service.toUpperCase(), 
        item.barber, 
        `RD$ ${item.price}`
      ]);

      // 4. Generar Tabla usando la función autoTable importada
      autoTable(doc, {
        startY: 55,
        head: [columns],
        body: rows,
        theme: 'grid',
        headStyles: { 
          fillColor: [15, 15, 15], 
          textColor: gold, 
          fontStyle: 'bold',
          fontSize: 10 
        },
        styles: { 
          fontSize: 9, 
          cellPadding: 5,
          font: "helvetica"
        },
        columnStyles: {
          3: { halign: 'right', fontStyle: 'bold' }
        },
        margin: { left: 20, right: 20 }
      });

      // 5. Total
      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setTextColor(40, 40, 40);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("Inversión Total: RD$ 4,300.00", 130, finalY);

      // 6. Descarga
      doc.save(`Elite_Reporte_${activeAppointment.year}.pdf`);

    } catch (error) {
      console.error("Error al generar PDF:", error);
      alert("Hubo un error al generar el archivo. Por favor, intenta de nuevo.");
    }
  };

  const handleAddToCalendar = () => {
    const months = {
      "Enero": "01", "Febrero": "02", "Marzo": "03", "Abril": "04", 
      "Mayo": "05", "Junio": "06", "Julio": "07", "Agosto": "08", 
      "Septiembre": "09", "Octubre": "10", "Noviembre": "11", "Diciembre": "12"
    };
    const startTime = `${activeAppointment.year}${months[activeAppointment.month]}${activeAppointment.day.padStart(2, '0')}T153000`;
    const endTime = `${activeAppointment.year}${months[activeAppointment.month]}${activeAppointment.day.padStart(2, '0')}T163000`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `💈 ${activeAppointment.service} - Elite`,
      dates: `${startTime}/${endTime}`,
      details: `Cita con ${activeAppointment.barber}`,
      location: activeAppointment.location
    });
    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-bg font-sans">
      <nav className="max-w-7xl mx-auto px-8 py-10 flex justify-between items-center border-b border-white/5">
        <button onClick={() => window.history.back()} className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.5em] text-white/30 hover:text-primary transition-all">
          <FontAwesomeIcon icon={faChevronLeft} className="group-hover:-translate-x-2 transition-transform duration-300" />
          Regresar
        </button>
        <div className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">Elite Member</div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-20">
        <header className="mb-32">
          <h2 className="text-8xl md:text-[10rem] font-black italic uppercase tracking-tighter leading-[0.8] mb-4">
            TU<br /><span className="text-primary">TIEMPO</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7">
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-8 md:p-14">
              <div className="flex flex-col md:flex-row gap-12 justify-between">
                <div>
                    <p className="text-9xl font-black italic leading-none">{activeAppointment.day}</p>
                    <p className="text-4xl font-black italic text-white/20 uppercase">{activeAppointment.month}</p>
                </div>
                <div className="flex-1 space-y-8">
                    <div className="grid grid-cols-2 gap-8 border-b border-white/5 pb-8">
                       <p className="text-2xl font-black italic uppercase">{activeAppointment.time}</p>
                       <p className="text-2xl font-black italic uppercase">{activeAppointment.service}</p>
                    </div>
                </div>
              </div>
              <div className="mt-16 flex flex-col sm:flex-row gap-6">
                 <button onClick={handleAddToCalendar} className="flex-1 bg-white text-bg py-5 rounded-2xl font-black uppercase italic text-[10px] tracking-[0.2em] hover:bg-primary transition-all">
                   Añadir a Google Calendar
                 </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4 mb-12">
              {historyData.map((item, i) => (
                <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4 opacity-60 hover:opacity-100 transition-opacity">
                  <div>
                    <p className="text-[10px] font-black text-primary uppercase italic">{item.date}</p>
                    <p className="text-xl font-black italic uppercase">{item.service}</p>
                  </div>
                  <p className="text-lg font-black italic">RD${item.price}</p>
                </div>
              ))}
            </div>

            {/* BOTÓN REPORTE PDF */}
            <button 
              onClick={generatePDFReport}
              className="w-full py-8 border border-primary/30 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.5em] text-primary hover:bg-primary hover:text-bg transition-all italic flex items-center justify-center gap-4 group"
            >
              Generar Reporte PDF <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-2 transition-transform" />                                                                                                                                                                                                                          
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyAppointments;