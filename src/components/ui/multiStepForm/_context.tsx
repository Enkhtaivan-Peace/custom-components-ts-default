import React, { createContext, useState, useContext, FC } from "react";
import { IMultiStepFormContext } from "./_interface";

const MultiStepFormContext = createContext<Partial<IMultiStepFormContext>>({});

const MultiStepFormProvider: FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [page, setPage] = useState<number>(0);
  const [formData, setFormData] = useState<any>({
    fullname: "",
    username: "",
    password: "",
    nickname: "",
    email: "",
    address: "",
    nationality: "",
    zipcode: "",
    highestQualification: "",
    occupation: "",
    about: "",
  });
  const setPageValue = (value: number) => {
    setPage(value);
  };
  const handleNext = () => {
    setPage((prev) => prev + 1);
  };
  const handlePrevious = () => {
    setPage((prev) => prev - 1);
  };

  const setFormDataValues = (values: any) => {
    const key = Object.entries(values)[0][0];
    const value = Object.entries(values)[0][1];
    setFormData({ ...formData, [key]: value });
  };
  return (
    <MultiStepFormContext.Provider
      value={{
        page,
        setPageValue,
        handleNext,
        handlePrevious,
        formData,
        setFormDataValues,
      }}
    >
      {children}
    </MultiStepFormContext.Provider>
  );
};

const useMultiStepFormCtx = () => useContext(MultiStepFormContext);

export { MultiStepFormContext, MultiStepFormProvider, useMultiStepFormCtx };
