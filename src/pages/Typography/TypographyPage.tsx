import React from "react";
import {
  Title,
  Label,
  TinyText,
  SmallText,
  MediumText,
  LargeText,
  Text,
} from "components/ui/typography/typography";
import { Flex } from "styles/globalLayout";
import { Variant } from "styles/styleTypes";
const TypographyPage = () => {
  return (
    <div>
      <div>Гарчиг:</div>
      <Flex column>
        <Title
          xs
          text="Энэ бол xs italic гарчиг"
          variant={Variant.PRIMARY}
          italic
        />
        <Title xs text="Энэ бол xs гарчиг" variant={Variant.SECONDARY} />
        <Title sm text="Энэ бол small гарчиг" variant={Variant.SUCCESS} />
        <Title text="Энэ бол md гарчиг" variant={Variant.INFO} />
        <Title lg text="Энэ бол lg гарчиг" variant={Variant.DANGER} />
        <Title xl text="Энэ бол xl гарчиг" variant={Variant.WARNING} />
        <Title xxl text="Энэ бол xxl гарчиг" />
        <Title xxxl text="Энэ бол xxxl гарчиг" />
      </Flex>

      <Flex gap={20}>
        <div>Label: </div>
        <Label text="энэ бол лэбел" variant={Variant.PRIMARY} />
        <Label text="энэ бол лэбел" variant={Variant.SECONDARY} />
        <Label text="энэ бол лэбел" variant={Variant.SUCCESS} />
        <Label text="энэ бол лэбел" variant={Variant.INFO} />
        <Label text="энэ бол лэбел" variant={Variant.WARNING} />
        <Label text="энэ бол лэбел" variant={Variant.DANGER} />
        <Label text="default энэ бол лэбел" />
      </Flex>
      <Flex gap={20}>
        <h3>Paragraph:</h3>
        <div>TinyText:</div>
        <TinyText
          italic
          variant={Variant.SUCCESS}
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <TinyText
          variant={Variant.INFO}
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>SmallText:</div>
        <SmallText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>MediumText:</div>
        <MediumText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>LargeText:</div>
        <LargeText text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />
        <div>Custom fontSize text / no-responsive-fluid /:</div>
        <Text
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
          fontSize={20}
        />
        <Text
          color="green"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
          fontSize={30}
        />
      </Flex>
    </div>
  );
};

export default TypographyPage;
