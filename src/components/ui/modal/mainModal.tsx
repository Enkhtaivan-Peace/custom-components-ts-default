import React, { useRef } from "react";
import { FcUndo } from "react-icons/fc";
import {
  ModalBody,
  ModalCss,
  ModalHeader,
  ModalFooter,
  OverLay,
  CleanButton,
} from "./_style";
import { Flex } from "styles/globalLayout";
import { useOnClickOutside } from "usehooks-ts";
interface IModal {
  children: React.ReactNode;
  variant: string;
  title: string;
  icon: any;
  onClose: () => void;
  actions: any;
  isCloseBtn?: boolean;
}
const MainModal = ({
  children,
  variant,
  title,
  icon,
  onClose,
  actions,
  isCloseBtn,
}: IModal) => {
  const ref = useRef() as React.MutableRefObject<HTMLDivElement>;
  useOnClickOutside(ref, onClose);
  return (
    <OverLay>
      <ModalCss ref={ref}>
        <ModalHeader>
          <Flex between>
            {title}{" "}
            {isCloseBtn && (
              <CleanButton onClick={onClose}>
                <FcUndo />
              </CleanButton>
            )}
          </Flex>
        </ModalHeader>
        <ModalBody>
          <Flex column gap={10} xCenter>
            <div>{icon && icon}</div>
            <div>{children}</div>
          </Flex>
        </ModalBody>
        <ModalFooter>
          <Flex gap={10} xCenter>
            {actions?.length > 0 && actions.map((button: any) => button)}
          </Flex>
        </ModalFooter>
      </ModalCss>
    </OverLay>
  );
};

export default MainModal;
