import { useEffect, useRef } from "react";

const BarberMobilePreview = ({ branding }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    iframeRef.current.contentWindow?.postMessage(
      {
        type: "BRANDING_UPDATE",
        payload: branding,
      },
      "*"
    );
  }, [branding]);

  return (
    <div className="aspect-[9/19] bg-surface rounded-[3rem] border-[10px] border-[#1a1a1a] overflow-hidden relative shadow-2xl">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1a1a1a] rounded-b-2xl z-20" />

      <iframe
        ref={iframeRef}
        src="/barber?preview=true"
        className="w-full h-full bg-white"
        style={{ border: "none" }}
      />
    </div>
  );
};

export default BarberMobilePreview;
