import { useForm } from "components/parts/form/useForm";
import Box from "components/ui/box/Box";
import { Title } from "components/ui/typography/typography";
import React, { FC } from "react";
import { Flex } from "styles/globalLayout";
import MultiStepFormUi from "components/ui/multiStepForm/MultiStepFormUi";
import SimpleForm from "components/ui/form/SimpleForm";

const FormPage: FC = () => {
  return (
    <>
      <Flex column gap={20}>
        <Title text="multi step form: " secondary />
        <Box shadow>
          <SimpleForm />
        </Box>
        <Box shadow>
          <MultiStepFormUi />
        </Box>
      </Flex>
    </>
  );
};

export default React.memo(FormPage);
