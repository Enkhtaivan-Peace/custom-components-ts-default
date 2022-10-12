import React from "react";
import Input from "components/ui/input/Input";
import InputUI from "components/ui/input/InputUI";
const FormPage = () => {
  return (
    <div>
      <InputUI inputname="name" placeholder="placeholder" />
      <InputUI inputname="email" placeholder="placeholder" />
    </div>
  );
};

export default FormPage;
