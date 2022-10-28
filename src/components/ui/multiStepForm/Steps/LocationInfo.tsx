import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import { Title } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { useMultiStepFormCtx } from "../_context";

const LocationInfo = () => {
  const { handlePrevious, handleNext, setFormDataValues, formData } =
    useMultiStepFormCtx();
  return (
    <div className="card">
      <Flex column gap={20}>
        <Title text="Location Info:" secondary />
        <InputUI
          inputname="address"
          placeholder="Address"
          secondary
          onChange={(val: any) => setFormDataValues!({ address: val })}
          defaultValue={formData.address}
        />
        <InputUI
          inputname="nationality"
          placeholder="Nationality"
          secondary
          onChange={(val: any) => setFormDataValues!({ nationality: val })}
          defaultValue={formData.nationality}
        />
        <InputUI
          inputname="zipcode"
          placeholder="Zipcode"
          secondary
          onChange={(val: any) => setFormDataValues!({ zipcode: val })}
          defaultValue={formData.zipcode}
        />
        <Flex gap={10} flexEnd>
          <Button text="Previous" secondary onClick={handlePrevious} />
          <Button text="Next" secondary onClick={handleNext} />
        </Flex>
      </Flex>
    </div>
  );
};

export default LocationInfo;
