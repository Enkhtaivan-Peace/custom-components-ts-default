import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import { Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { useMultiStepFormCtx } from "../_context";

const SignUp = () => {
  const { handleNext, setFormDataValues, formData } = useMultiStepFormCtx();

  console.log(formData);
  return (
    <div className="card">
      <Flex column gap={20} padding={{ pl: 20, pr: 20, pb: 20 }}>
        <Title text="Sign up:" secondary />
        <InputUI
          inputname="full_name"
          placeholder="Full Name"
          primary
          onChange={(val: any) => setFormDataValues!({ fullname: val })}
        />
        <InputUI
          inputname="username"
          placeholder="User Name"
          primary
          onChange={(val: any) => setFormDataValues!({ username: val })}
        />
        <InputUI
          inputname="password"
          placeholder="Password"
          primary
          onChange={(val: any) => setFormDataValues!({ password: val })}
        />
        <Flex flexEnd>
          <Button text="Next" primary onClick={handleNext} />
        </Flex>
      </Flex>
    </div>
  );
};

export default SignUp;
