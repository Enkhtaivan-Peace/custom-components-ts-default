import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import { Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { useMultiStepFormCtx } from "../_context";

const PersonalInfo = () => {
  const { handlePrevious, handleNext, setFormDataValues, formData } =
    useMultiStepFormCtx();
  return (
    <div className="card">
      <Flex column gap={20}>
        <Title text="Personal Info:" secondary />
        <InputUI
          inputname="nickname"
          placeholder="Nickname"
          secondary
          onChange={(val: any) => setFormDataValues!({ nickname: val })}
          defaultValue={formData.nickname}
        />
        <InputUI
          inputname="email"
          placeholder="Email"
          secondary
          onChange={(val: any) => setFormDataValues!({ email: val })}
          defaultValue={formData.email}
        />
        <Flex gap={10} flexEnd>
          <Button text="Previous" secondary onClick={handlePrevious} />
          <Button text="Next" secondary onClick={handleNext} />
        </Flex>
      </Flex>
    </div>
  );
};

export default PersonalInfo;
