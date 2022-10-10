import React from "react";
import { Flex } from "styles/layoutStyle";
import Button from "components/ui/button/Button";
import { Variant } from "styles/styleTypes";
const ButtonPage = () => {
  return (
    <Flex gap={10}>
      <Button text="primary" variant={Variant.PRIMARY} outline />
      <Button text="secondary" variant={Variant.SECONDARY} outline />
      <Button text="success" variant={Variant.SUCCESS} outline />
      <Button text="info" variant={Variant.INFO} outline />
      <Button text="warning" variant={Variant.WARNING} outline />
      <Button text="danger" variant={Variant.DANGER} outline />
      <Button text="disabled" variant={Variant.DISABLED} outline />
      <Button text="default" outline />
    </Flex>
  );
};

export default ButtonPage;
