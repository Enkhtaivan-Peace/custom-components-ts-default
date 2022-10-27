import React from "react";
import MultiStepForm from "./MultiStepForm";
import { MultiStepFormProvider } from "./_context";

const MultiStepFormUi = () => {
  return (
    <MultiStepFormProvider>
      <MultiStepForm />
    </MultiStepFormProvider>
  );
};

export default MultiStepFormUi;
