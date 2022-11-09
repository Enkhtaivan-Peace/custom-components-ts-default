import React from "react";
import Box from "components/ui/box/Box";
import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import { Title } from "components/ui/typography/typography";
import { Flex, Grid } from "styles/globalLayout";
import { InputPadding } from "styles/spacing";
import { LoginFormStyled } from "./_style";
import useAuth from "redux/auth/useAuth";
import { useInputText } from "common/ui/inputHooks";
const LoginPage = () => {
  const { login, auth } = useAuth();
  const { inputTextValue: email } = useInputText("login_email");
  const { inputTextValue: password } = useInputText("login_password");

  const handleClick = () => {
    if (!email || !password) throw new Error("email, password oruul!");
    login({ email, password });
  };
  return (
    <Grid>
      <LoginFormStyled>
        <Box padding={InputPadding}>
          <Flex column gap={10}>
            <Title text="Sweety CMS 1.0" danger />
            <InputUI inputname="login_email" primary />
            <InputUI inputname="login_password" primary />
            <Button primary text="Нэвтрэх" onClick={handleClick} />
          </Flex>
        </Box>
      </LoginFormStyled>
    </Grid>
  );
};

export default React.memo(LoginPage);
