import React, { useState, useEffect } from "react";
import { SmallText, Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import InputUI from "../input/InputUI";
import Button from "../button/Button";
import { InputPadding } from "styles/spacing";
import Box from "../box/Box";
import FileInputRow from "../input/FileInputRow/FileInputRow";

interface IUserForm {
  username: string | number | undefined;
  email: string | number | undefined;
  birthday: string | number | undefined;
  password: string | number | undefined;
  confirmPassword: string | number | undefined;
}
interface IFormErrors extends IUserForm {}
const SimpleForm = () => {
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [formData, setFormData] = useState<IUserForm>({
    username: "",
    email: "",
    birthday: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<any | {}>({
    username: "",
    email: "",
    birthday: "",
    password: "",
    confirmPassword: "",
  });
  const setFormDataValue = (values: any) => {
    const key = Object.entries(values)[0][0];
    const value = Object.entries(values)[0][1];
    setFormData({ ...formData, [key]: value });
  };
  // const handleChange = (val: any) => {
  //   setFormDataValue({ ...values, [key]: value });
  // };

  useEffect(() => {
    if (Object.keys(errors).length === 0 && isSubmit) {
      console.log("end===>", formData);
    }
  }, []);

  const validate = (values: any) => {
    const errors: any = {};
    const regex: RegExp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!values.username) {
      errors.username = "username is required";
    }

    if (!values.email) {
      errors.email = "email is required";
    } else if (!regex.test(values.email)) {
      errors.email = "this is not valid email format!";
    }

    if (!values.birthday) {
      errors.birthday = "birthday is required";
    }

    if (!values.password) {
      errors.password = "password is required";
    } else if (values.password.length < 4) {
      errors.password = "password must be more than 4 characters";
    } else if (values.password.length > 10) {
      errors.password = "password cannot exceed more than 10 characters";
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = "confirmPassword is required";
    } else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = "password doesnt match each others";
    }
    return errors;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    setErrors(validate(formData));
    setIsSubmit(true);
    const formDataObj = new FormData(e.target);
    const data = Object.fromEntries(formDataObj.entries());
    console.log(`formData: `, data);
    console.log(`values state: `, formData);
  };
  return (
    <form onSubmit={handleSubmit} className="form">
      {Object.keys(errors).length === 0 && isSubmit ? (
        <SmallText text="success validation" danger />
      ) : (
        <Flex xCenter gap={50}>
          <Box shadow>
            <Title sm text="form values state:" />
            <pre>{JSON.stringify(formData, undefined, 2)}</pre>
          </Box>
          <Box shadow>
            <Title sm text="errors state:" />
            <pre>{JSON.stringify(errors, undefined, 2)}</pre>
          </Box>
        </Flex>
      )}

      <Flex column gap={20} padding={InputPadding}>
        <Title text="Register" danger />
        <InputUI
          inputname="username"
          placeholder="username"
          defaultValue={formData.username}
          onChange={(val: any) => setFormDataValue({ username: val })}
          primary
          isError={errors.username ? true : false}
        />
        <SmallText text={errors.username} danger />
        <InputUI
          inputname="email"
          placeholder="email"
          defaultValue={formData.email}
          onChange={(val: any) => setFormDataValue({ email: val })}
          primary
          isError={errors.email ? true : false}
        />
        <SmallText text={errors.email} danger />
        <InputUI
          inputname="birthday"
          placeholder="birthday"
          onChange={(val: any) => setFormDataValue({ birthday: val })}
          primary
          isError={errors.birthday ? true : false}
        />
        <SmallText text={errors.birthday} danger />

        <InputUI
          inputname="password"
          placeholder="password"
          onChange={(val: any) => setFormDataValue({ password: val })}
          primary
          isError={errors.password ? true : false}
        />
        <SmallText text={errors.password} danger />

        <InputUI
          inputname="confirmPassword"
          placeholder="confirmPassword"
          onChange={(val: any) => setFormDataValue({ confirmPassword: val })}
          primary
          isError={errors.confirmPassword ? true : false}
        />
        <SmallText text={errors.confirmPassword} danger />
        <FileInputRow id="file_field" />
        <Flex flexEnd>
          <Button isSubmit text="Submit" success />
        </Flex>
      </Flex>
    </form>
  );
};

export default React.memo(SimpleForm);
