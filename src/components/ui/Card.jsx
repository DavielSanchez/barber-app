export const Card = ({ children, className = "" }) => (
  <div className={`bg-surface rounded-ui p-6 border border-main shadow-xl ${className}`}>
    {children}
  </div>
);