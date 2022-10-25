import React from "react";
import { Flex } from "styles/globalLayout";
import Button, { ElegantBtn, IconBtn } from "components/ui/button/Button";
import { Variant } from "styles/styleTypes";
import { FiPlus } from "react-icons/fi";
const ButtonPage = () => {
  return (
    <>
      <Flex gap={10} margin={{ mt: 20 }}>
        <div>Outlined Buttons:</div>
        <Button text="primary" primary outline />
        <Button text="secondary" secondary outline />
        <Button text="success" success outline />
        <Button text="info" info outline />
        <Button text="warning" warning outline />
        <Button text="danger" danger outline />
        <Button text="disabled" variant={Variant.DISABLED} outline />
        <Button text="light" light outline />
        <Button text="dark" dark outline />
      </Flex>
      <Flex gap={10} margin={{ mt: 20 }}>
        <div>Backgrounded Buttons:</div>
        <Button text="primary" primary xs />
        <Button text="secondary" secondary sm />
        <Button text="success" success />
        <Button text="info" info />
        <Button text="warning" warning />
        <Button text="danger" danger />
        <Button text="light" light />
        <Button text="disabled" disabled variant={Variant.DISABLED} />
        <Button text="default" dark />
      </Flex>
      <Flex gap={20} margin={{ mt: 20 }}>
        <div>Elegant button: </div>
        <ElegantBtn text="elegant button" />
      </Flex>
      <Flex margin={{ mt: 20 }}>
        <div>Icon button: </div>
        <IconBtn icon={<FiPlus />} />
      </Flex>
    </>
  );
};

export default ButtonPage;
