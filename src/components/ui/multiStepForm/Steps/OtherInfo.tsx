import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import TextareaUi from "components/ui/textarea/TextareaUi";
import { Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { useMultiStepFormCtx } from "../_context";

const OtherInfo = () => {
  const { handlePrevious, setFormDataValues } = useMultiStepFormCtx();
  return (
    <div className="card">
      <Flex column gap={20} padding={{ pl: 20, pr: 20, pb: 20 }}>
        <Title text="Other Info: " secondary />
        <InputUI
          inputname="highestQualification"
          placeholder="Highest Qualification"
          secondary
          onChange={(val: any) =>
            setFormDataValues!({ highestQualification: val })
          }
        />
        <InputUI
          inputname="occupation"
          placeholder="Occupation"
          secondary
          onChange={(val: any) => setFormDataValues!({ occupation: val })}
        />
        <TextareaUi name="about" secondary placeholder="about" />
        <Flex gap={10} flexEnd>
          <Button text="Previous" secondary onClick={handlePrevious} />
          <Button
            text="Submit"
            success
            onClick={() => {
              alert("You've successfully submitted this form");
            }}
          />
        </Flex>
      </Flex>
    </div>
  );
};

export default OtherInfo;
