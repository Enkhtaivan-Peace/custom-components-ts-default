import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import TextareaUi from "components/ui/textarea/TextareaUi";
import { Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { useMultiStepFormCtx } from "../_context";

const OtherInfo = () => {
  const { handlePrevious, setFormDataValues, formData } = useMultiStepFormCtx();
  return (
    <div className="card">
      <Flex column gap={20}>
        <Title text="Other Info: " secondary />
        <InputUI
          inputname="highestQualification"
          placeholder="Highest Qualification"
          secondary
          onChange={(val: any) =>
            setFormDataValues!({ highestQualification: val })
          }
          defaultValue={formData.highestQualification}
        />
        <InputUI
          inputname="occupation"
          placeholder="Occupation"
          secondary
          onChange={(val: any) => setFormDataValues!({ occupation: val })}
          defaultValue={formData.occupation}
        />
        <TextareaUi
          name="about"
          secondary
          placeholder="about"
          onChange={(val: any) => setFormDataValues!({ about: val })}
          defaultValue={formData.about}
        />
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
