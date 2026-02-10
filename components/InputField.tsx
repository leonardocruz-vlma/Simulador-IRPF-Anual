import React, { useState, useEffect } from 'react';

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  type?: 'number' | 'currency';
  icon?: string;
  helperText?: string;
  step?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  type = 'currency',
  icon,
  helperText,
  step = "0.01"
}) => {
  const [inputValue, setInputValue] = useState<string>(value === 0 ? '' : value.toString());
  const [isFocused, setIsFocused] = useState(false);

  // Sincroniza o valor interno com a prop quando perde o foco
  useEffect(() => {
    if (!isFocused) {
      if (value === 0) {
        setInputValue('');
      } else {
        // Para tipos monetários, garante 2 casas decimais ao perder o foco
        setInputValue(type === 'currency' ? value.toFixed(2) : value.toString());
      }
    }
  }, [value, isFocused, type]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    const parsed = parseFloat(val);
    onChange(isNaN(parsed) ? 0 : parsed);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-gray-600 flex items-center gap-2">
        {icon && <i className={`${icon} text-app-accent w-4`}></i>}
        {label}
      </label>
      <div className="relative group">
        {type === 'currency' && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-app-accent font-medium pointer-events-none transition-colors text-sm">
            R$
          </span>
        )}
        <input
          type="number"
          step={step}
          value={inputValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="0,00"
          className={`w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm text-gray-800 transition-all outline-none focus:ring-2 focus:ring-app-accent/20 focus:border-app-accent placeholder-gray-300 ${
            type === 'currency' ? 'pl-10' : ''
          }`}
        />
      </div>
      {helperText && <p className="text-[10px] text-gray-400 leading-tight font-medium">{helperText}</p>}
    </div>
  );
};