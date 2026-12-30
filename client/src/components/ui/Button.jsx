import { forwardRef } from 'react';

const cls = {
  primary:   'btn-primary',
  outline:   'btn-outline',
  ghost:     'btn-ghost',
  danger:    'btn-danger',
  navy:      'btn-navy',
  secondary: 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-surface-100 text-surface-700 font-semibold text-sm hover:bg-surface-200 focus:outline-none focus:ring-2 focus:ring-surface-300 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs rounded-lg',
  md: '',
  lg: 'px-7 py-3.5 text-base',
};

const Button = forwardRef(function Button(
  { children, className = '', variant = 'primary', size = 'md', disabled = false, type = 'button', ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`${cls[variant] ?? cls.primary} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
