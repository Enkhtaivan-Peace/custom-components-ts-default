import React from "react";
import { Flex } from "styles/globalLayout";
import Button, { ElegantBtn, IconBtn } from "components/ui/button/Button";
import { Variant } from "styles/styleTypes";
import { FiPlus } from "react-icons/fi";
const ButtonPage = () => {
  return (
    <>
      <Flex gap={10}>
        <div>Outlined Buttons:</div>
        <Button text="primary" variant={Variant.PRIMARY} outline />
        <Button text="secondary" variant={Variant.SECONDARY} outline />
        <Button text="success" variant={Variant.SUCCESS} outline />
        <Button text="info" variant={Variant.INFO} outline />
        <Button text="warning" variant={Variant.WARNING} outline />
        <Button text="danger" variant={Variant.DANGER} outline />
        <Button text="disabled" variant={Variant.DISABLED} outline />
        <Button text="default" outline />
      </Flex>
      <Flex gap={10}>
        <div>Backgrounded Buttons:</div>
        <Button text="primary" variant={Variant.PRIMARY} />
        <Button text="secondary" variant={Variant.SECONDARY} />
        <Button text="success" variant={Variant.SUCCESS} />
        <Button text="info" variant={Variant.INFO} />
        <Button text="warning" variant={Variant.WARNING} />
        <Button text="danger" variant={Variant.DANGER} />
        <Button text="disabled" variant={Variant.DISABLED} />
        <Button text="default" />
      </Flex>
      <Flex>
        <div>Elegant button: </div>
        <ElegantBtn text="elegant button" />
      </Flex>
      <Flex>
        <div>Icon button: </div>
        <IconBtn icon={<FiPlus />} />
      </Flex>
    </>
  );
};

export default ButtonPage;
