import React, { useState } from 'react';

export default function AuthField({
  label,
  icon: Icon,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  autoComplete,
  trailing,
  id,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label
          htmlFor={id}
          className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 block transition-colors duration-200 hover:text-amber-400/80"
        >
          {label}
        </label>
        {trailing}
      </div>
      <div className="relative group">
        <Icon
          className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 ${
            focused ? 'text-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.7)]' : 'text-slate-500 group-hover:text-slate-400'
          }`}
        />
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-zinc-900/90 border border-zinc-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all duration-300"
        />
      </div>
    </div>
  );
}