import { forwardRef } from 'react';

const cls = {
  primary:   'btn-primary',
  outline:   'btn-outline',
  ghost:     'btn-ghost',
  danger:    'btn-danger',
  navy:      'btn-navy',
  secondary: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-surface-300 bg-white text-surface-700 font-medium text-sm hover:bg-surface-100 focus:outline-none focus:ring-2 focus:ring-surface-300 focus:ring-offset-2 active:translate-y-px transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
};

const sizes = {
  sm: 'px-3 py-1.5 text-[13px] rounded-md',
  md: '',
  lg: 'px-5 py-3 text-[15px]',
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
