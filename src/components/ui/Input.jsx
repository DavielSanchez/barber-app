export const Input = ({ label, ...props }) => (
  <div className="w-full mb-5">
    {label && <label className="block text-text-muted mb-2 text-sm font-medium">{label}</label>}
    <input 
      className="w-full p-3.5 bg-white/5 border border-main rounded-ui text-text-main outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-text-muted/50"
      {...props} 
    />
  </div>
);