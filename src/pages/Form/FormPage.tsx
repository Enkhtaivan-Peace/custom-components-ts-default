import React from "react";
import Input from "components/ui/input/Input";
import InputUI from "components/ui/input/InputUI";
import { useSelector } from "react-redux";
const FormPage = () => {
  const inputText = useSelector((state: any) => state.ui.inputText);
  console.log("inputText: ", inputText);
  return (
    <div>
      <InputUI inputname="input_1" placeholder="no value" />
      <InputUI inputname="name" placeholder="placeholder" value="bbb" />
      <InputUI inputname="email" placeholder="placeholder" value="bbb" />
    </div>
  );
};

export default FormPage;
