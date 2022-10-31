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
const TypographyPage = () => {
  return (
    <div>
      <Flex column gap={10} padding={{ pb: 20 }}>
        <MediumText text="Аливаа текстний хувьд:" danger />
        <SmallText text="Өнгөний сонголтууд => / primary, secondary, success, info, , danger, light, dark, disabled /" />
        <SmallText text="Хэмжээний сонголтууд: / xs, sm, md, lg, xl, xxl, xxxl /" />
        <SmallText
          text="FontWeight - ний сонголтууд: /  thin, thinItalic, regular, medium, fontLight, bold,
          extraBold /"
        />
      </Flex>
      <div>Гарчиг:</div>
      <Flex column>
        <Title text="Энэ бол xs italic гарчиг" primary italic xs />
        <Title text="Энэ бол xs гарчиг" secondary xs />
        <Title text="Энэ бол small гарчиг" success sm />
        <Title text="Энэ бол md гарчиг" info />
        <Title text="Энэ бол lg гарчиг" warning lg />
        <Title text="Энэ бол xl гарчиг" danger xl />
        <Title text="Энэ бол xxl гарчиг" light xxl />
        <Title text="Энэ бол xxxl гарчиг" dark xxxl />
      </Flex>

      <Flex column margin={{ mt: 100 }}>
        <div>Font weight:</div>
        <Title text="thin гарчиг" primary italic xs thin />
        <Title text="thinItalic xs гарчиг" secondary xs thinItalic />
        <Title text="regular small гарчиг" success sm regular />
        <Title text="medium md гарчиг" info medium />
        <Title text="fontLight lg гарчиг" warning lg fontLight />
        <Title text="bold xl гарчиг" danger xl bold />
        <Title text="extraBold xxl гарчиг" xxl extraBold />
      </Flex>

      <Flex gap={20} column margin={{ mt: 100 }}>
        <div>Label: </div>
        <Label text="энэ бол лэбел" primary xs />
        <Label text="энэ бол лэбел" secondary sm />
        <Label text="энэ бол лэбел" success md />
        <Label text="энэ бол лэбел" info lg />
        <Label text="энэ бол лэбел" warning xl />
        <Label text="энэ бол лэбел" danger xxl />
        <Label text="энэ бол лэбел" light xxxl />
        <Label text="энэ бол лэбел" dark />
        <Label text="default энэ бол лэбел" />
      </Flex>
      <Flex gap={20}>
        <h3>Paragraph:</h3>
        <div>TinyText:</div>
        <TinyText
          italic
          success
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <TinyText
          info
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>SmallText:</div>
        <SmallText
          danger
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>MediumText:</div>
        <MediumText
          warning
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>LargeText:</div>
        <LargeText
          secondary
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div>Custom fontSize text / no-responsive-fluid /:</div>
        <Text
          fontSize={20}
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <Text
          color="cyan"
          fontSize={30}
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
      </Flex>
    </div>
  );
};

export default React.memo(TypographyPage);
