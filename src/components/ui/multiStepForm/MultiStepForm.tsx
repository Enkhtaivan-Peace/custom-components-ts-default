import React, { useState } from "react";
import PersonalInfo from "./Steps/PersonalInfo";
import LocationInfo from "./Steps/LocationInfo";
import OtherInfo from "./Steps/OtherInfo";
import SignUp from "./Steps/SignUp";
import {
  ProgressBar,
  Progress,
  FormContainer,
  MultiStepWrapper,
} from "./_style";
import { useMultiStepFormCtx } from "./_context";
import { Flex } from "styles/globalLayout";
import { InputPadding } from "styles/spacing";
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
    <Flex column padding={{ pl: 20, pr: 20, pb: 20, pt: 20 }}>
      <ProgressBar>
        <Progress page={page!} />
      </ProgressBar>
      <FormContainer>{componentList[page!]}</FormContainer>
    </Flex>
  );
};

export default MultiStepForm;
