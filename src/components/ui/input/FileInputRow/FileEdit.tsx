import Box from "components/ui/box/Box";
import Button from "components/ui/button/Button";
import Img from "components/ui/image/Img";
import { SmallText } from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { IFileBox } from "./_interface";

const FileEdit = (props: IFileBox) => {
  return (
    <Flex yCenter gap={10}>
      <Box shadow>
        <Flex yCenter xCenter>
          <Img src={props.src} />
        </Flex>
      </Box>
      <SmallText text={props.fileName} />
      <Button xs warning text="remove file" onClick={props.onClick} />
    </Flex>
  );
};

export default FileEdit;
