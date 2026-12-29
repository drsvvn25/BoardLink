import { useState } from 'react';

export default function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  required = false,
  placeholder = '',
  error = '',
  className = '',
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={required}
        placeholder={placeholder}
        className={`w-full border rounded-lg px-3 py-2.5 text-sm transition-all ${
          error
            ? 'border-red-500 focus:ring-red-500'
            : isFocused
              ? 'border-primary-600 focus:ring-2 focus:ring-primary-500'
              : 'border-gray-300 focus:border-primary-500'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
