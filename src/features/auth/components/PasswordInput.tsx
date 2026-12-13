import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import { type UseFormRegisterReturn } from "react-hook-form";

type PasswordInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  registration?: UseFormRegisterReturn;
};

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, registration }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="flex flex-col gap-5 items-center">
        <Field label={label} className="text-sm mb-2" error={error}>
          <div className="relative w-sm">
            <Input
              ref={ref}
              type={showPassword ? "text" : "password"}
              className="w-full py-5! pr-12 rounded-full!"
              {...registration}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </Field>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;
