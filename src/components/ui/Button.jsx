export const Button = ({ variant = 'primary', children, ...props }) => {
  const variants = {
    primary: "bg-primary text-bg hover:bg-primary-hover",
    outline: "border border-primary text-primary hover:bg-primary/10"
  };

  return (
    <button 
      className={`w-full py-4 px-6 rounded-ui font-bold text-base transition-all active:scale-95 ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
};