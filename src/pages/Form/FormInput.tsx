import { useState } from "react";
import "./_forminput.css";
interface IFormInput {
  id: number | string;
  name: string;
  type: string;
  placeholder: string;
  errorMessage?: string;
  label?: string;
  pattern?: any;
  required?: boolean;
  value: string;
  onChange: (e?: any) => void;
}
const FormInput = (props: IFormInput) => {
  const [focused, setFocused] = useState(false);
  const {
    label,
    errorMessage,
    onChange,
    id,
    name,
    value,
    type,
    placeholder,
    required,
  } = props;

  const handleFocus = (e: any) => {
    setFocused(true);
  };

  return (
    <div className="formInput">
      <label>{label}</label>
      <input
        id={id + ""}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required ? true : false}
        defaultValue={value}
        pattern={props.pattern}
        onChange={onChange}
        onBlur={handleFocus}
        onFocus={() => name === "confirmPassword" && setFocused(true)}
      />
      <span>{errorMessage}</span>
    </div>
  );
};

export default FormInput;
