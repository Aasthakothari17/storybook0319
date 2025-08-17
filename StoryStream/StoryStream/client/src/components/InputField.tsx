import { forwardRef, useState } from 'react';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: string;
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  className?: string;
  'data-testid'?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value = '',
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      loading = false,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      showClearButton = false,
      showPasswordToggle = false,
      className,
      'data-testid': testId,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState(value);

    const actualValue = value !== undefined ? value : internalValue;
    const isPassword = type === 'password' || showPasswordToggle;
    const inputType = isPassword && showPassword ? 'text' : type;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e);
      } else {
        setInternalValue(e.target.value);
      }
    };

    const handleClear = () => {
      const syntheticEvent = {
        target: { value: '' },
        currentTarget: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      
      if (onChange) {
        onChange(syntheticEvent);
      } else {
        setInternalValue('');
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Size-based classes
    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3',
      lg: 'px-5 py-4 text-lg',
    };

    const roundedClasses = {
      sm: 'rounded-md',
      md: 'rounded-lg',
      lg: 'rounded-xl',
    };

    // Variant-based classes
    const variantClasses = {
      filled: cn(
        'bg-gray-100 dark:bg-gray-700 border-0',
        roundedClasses[size],
        'focus:ring-2 focus:ring-storybook-blue'
      ),
      outlined: cn(
        'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600',
        roundedClasses[size],
        'focus:ring-2 focus:ring-storybook-blue focus:border-transparent'
      ),
      ghost: cn(
        'bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 rounded-none',
        'focus:border-storybook-blue'
      ),
    };

    // State-based classes
    const stateClasses = cn(
      invalid && 'border-red-300 dark:border-red-500 focus:ring-red-200 focus:border-red-300',
      disabled && 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 cursor-not-allowed opacity-60'
    );

    const inputClasses = cn(
      'w-full transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500',
      'text-gray-900 dark:text-white',
      sizeClasses[size],
      variantClasses[variant],
      stateClasses,
      className
    );

    const showRightIcons = (showClearButton && actualValue) || showPasswordToggle || loading;

    return (
      <div className="space-y-2" data-testid={testId}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            value={actualValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            className={inputClasses}
            {...props}
            data-testid={testId ? `${testId}-input` : undefined}
          />
          
          {showRightIcons && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              {loading && (
                <Loader2 
                  className="h-4 w-4 animate-spin text-gray-400" 
                  data-testid={testId ? `${testId}-loading` : undefined}
                />
              )}
              
              {showClearButton && actualValue && !loading && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  disabled={disabled}
                  data-testid={testId ? `${testId}-clear` : undefined}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              
              {showPasswordToggle && !loading && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  disabled={disabled}
                  data-testid={testId ? `${testId}-password-toggle` : undefined}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
        
        {!invalid && helperText && (
          <p 
            className="text-sm text-gray-500 dark:text-gray-400"
            data-testid={testId ? `${testId}-helper` : undefined}
          >
            {helperText}
          </p>
        )}
        
        {invalid && errorMessage && (
          <p 
            className="text-sm text-red-500"
            data-testid={testId ? `${testId}-error` : undefined}
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;
