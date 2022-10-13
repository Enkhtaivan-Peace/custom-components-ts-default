import React from "react";
import Input from "components/ui/input/Input";
import InputUI from "components/ui/input/InputUI";
import { useSelector } from "react-redux";
import { SelectUi } from "components/ui/select/SelectUi";
const FormPage = () => {
  const inputText = useSelector((state: any) => state.ui.inputText);
  console.log("inputText: ", inputText);
  const options = [
    { label: "selectLabel1", value: 0 },
    { label: "selectLabel2", value: 1 },
    { label: "selectLabel3", value: 2 },
  ];
  return (
    <div>
      <InputUI inputname="input_1" placeholder="no value" />
      <InputUI inputname="name" placeholder="placeholder" value="bbb" />
      <InputUI inputname="email" placeholder="placeholder" value="bbb" />
      <SelectUi options={options} />
    </div>
  );
};

export default FormPage;
