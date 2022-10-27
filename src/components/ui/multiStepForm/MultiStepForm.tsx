import React, { useState } from "react";
import PersonalInfo from "./Steps/PersonalInfo";
import LocationInfo from "./Steps/LocationInfo";
import OtherInfo from "./Steps/OtherInfo";
import SignUp from "./Steps/SignUp";
import { ProgressBar, Progress, FormContainer } from "./_style";
import { useMultiStepFormCtx } from "./_context";
const MultiStepForm = () => {
  const { page } = useMultiStepFormCtx();
  console.log("page: ", page);
  const componentList = [
    <SignUp />,
    <LocationInfo />,
    <PersonalInfo />,
    <OtherInfo />,
  ];
  return (
    <>
      <ProgressBar>
        <Progress page={page!} />
      </ProgressBar>
      <FormContainer>{componentList[page!]}</FormContainer>
    </>
  );
};

export default MultiStepForm;
