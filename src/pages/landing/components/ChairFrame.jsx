import React from 'react';

const ChairFrame = () => {
  return (
    <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
      <iframe
        title="Barber Chair"
        className="w-[150%] h-[150%] md:w-[100%] md:h-[100%] opacity-80"
        style={{
          border: 'none',
          filter: 'contrast(1.1) brightness(0.8) grayscale(0.2)',
          // Esto ayuda a que el fondo del iframe se sienta parte de tu web negra
          mixBlendMode: 'screen' 
        }}
        src="https://sketchfab.com/models/f536c6afba0b4b809d2ad3ac65b310bf/embed?autostart=1&camera=0&preload=1&transparent=1&ui_hint=0&ui_infos=0&ui_stop=0&ui_watermark=0&ui_controls=0"
        allow="autoplay; fullscreen; xr-spatial-tracking"
      ></iframe>
      
      {/* Capa extra para evitar que el usuario 'atrapé' el mouse en el 3D por error */}
      <div className="absolute inset-0 z-10 bg-transparent" />
    </div>
  );
};

export default ChairFrame;