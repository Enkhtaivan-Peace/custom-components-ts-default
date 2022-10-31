import React from "react";
import Input from "components/ui/input/Input";
import InputUI from "components/ui/input/InputUI";
import { useSelector } from "react-redux";
import { SelectUi } from "components/ui/select/SelectUi";
import { Flex, Grid } from "styles/globalLayout";
import { useSelectBoxValue } from "common/ui/selectBoxHooks";
import { Title } from "components/ui/typography/typography";
import { useCheckboxValue } from "common/ui/checkboxHooks";
import Box from "components/ui/box/Box";
import CheckboxUi from "components/ui/checkbox/CheckboxUi";
import TextareaUi from "components/ui/textarea/TextareaUi";
import RadioList from "components/ui/radioButton/RadioList";
import SearchInputUI from "components/ui/input/SearchInputUI";
import Fieldset from "components/ui/fieldset/Fieldset";
import FileInput from "components/ui/input/FileInputUI";
const FormElementsPage = () => {
  const inputText = useSelector((state: any) => state.ui.inputText);
  console.log("inputText: ", inputText);
  // const { selectValue } = useSelectBoxValue("singleSelect");
  const { selectValue } = useSelectBoxValue("multiSelect");
  console.log("selected value or values: ", selectValue);
  const { checkboxValue } = useCheckboxValue("checkboxui", "checkboxui");
  console.log(`checkboxValue: `, checkboxValue);
  const options = [
    { label: "selectLabel1", value: 0 },
    { label: "selectLabel2", value: 1 },
    { label: "selectLabel3", value: 2 },
    { label: "selectLabel4", value: 3 },
    { label: "selectLabel5", value: 4 },
    { label: "selectLabel6", value: 5 },
    { label: "selectLabel7", value: 6 },
    { label: "selectLabel8", value: 7 },
    { label: "selectLabel9", value: 8 },
    { label: "selectLabel10", value: 9 },
    { label: "selectLabel11", value: 10 },
  ];

  const radioOptions = [
    { label: "radio_1", value: 1 },
    { label: "radio_2", value: 2 },
    { label: "radio_3", value: 3 },
    { label: "radio_4", value: 4 },
  ];
  return (
    <>
      {/*  Flex - ийн дотор Grid хийх хэрэггүй.   */}
      <Grid gap={10}>
        <Flex column gap={10}>
          <Title text="Inputs: " primary />
          <InputUI inputname="default" placeholder="default" />
          <InputUI inputname="input_1" placeholder="primary" primary />
          <InputUI
            inputname="input_2"
            placeholder="placeholder"
            defaultValue="secondary"
            secondary
          />
          <InputUI
            inputname="input_3"
            placeholder="placeholder"
            defaultValue="success"
            success
          />
          <InputUI
            inputname="input_4"
            placeholder="placeholder"
            defaultValue="info"
            info
          />
          <InputUI
            inputname="input_5"
            placeholder="placeholder"
            defaultValue="warning"
            warning
          />
          <InputUI
            inputname="input_6"
            placeholder="placeholder"
            defaultValue="danger"
            danger
          />
          <InputUI
            inputname="input_7"
            placeholder="placeholder"
            defaultValue="light"
            light
          />
          <InputUI
            inputname="input_7"
            placeholder="placeholder"
            defaultValue="dark"
            dark
          />
          <Title text="Input Sizes: " primary />
          <InputUI
            inputname="input_8"
            placeholder="placeholder"
            defaultValue="Md size Input"
            dark
            md
          />
          <InputUI
            inputname="input_9"
            placeholder="placeholder"
            defaultValue="Lg size Input"
            info
            lg
          />
        </Flex>
      </Grid>

      <Grid gap={10}>
        <Flex column margin={{ mt: 20 }} gap={20}>
          <Title text="search input:" primary />
          <SearchInputUI
            id="search_primary"
            inputname="search_primary"
            onClick={() => console.log("click ...")}
            primary
            placeholder="primary search xs"
            fullWidth
            xs
          />
          <SearchInputUI
            id="search_secondary"
            inputname="search_secondary"
            onClick={() => console.log("click ...")}
            secondary
            fullWidth
            placeholder="secondary search"
          />
          <SearchInputUI
            id="search_default"
            inputname="search_default"
            onClick={() => console.log("click ...")}
            placeholder="default search"
            fullWidth
          />
          <SearchInputUI
            id="search"
            inputname="search_field"
            onClick={() => console.log("click ...")}
            placeholder="no-border search"
            fullWidth
            noBorder
          />
        </Flex>
      </Grid>

      <Grid>
        <Flex column gap={20} margin={{ mt: 50 }}>
          <Title text="FileInput:" primary />
          <FileInput inputname="fileInput_1" id="fileInput_1" primary />
          <FileInput inputname="fileInput_2" id="fileInput_2" secondary />
          <FileInput inputname="fileInput_3" id="fileInput_3" warning />
          <FileInput inputname="fileInput_4" id="fileInput_4" noBorder />
        </Flex>
      </Grid>

      <Grid gap={10}>
        <Flex column gap={10} margin={{ mt: 40 }}>
          <Title text="Single SelectBox: " primary />

          <SelectUi options={options} inputName="no-val" xs />
          <SelectUi options={options} inputName="primary" primary sm />
          <SelectUi
            options={options}
            inputName="primary"
            value={options[3]}
            secondary
            md
          />
          <SelectUi
            options={options}
            inputName="success"
            value={options[3]}
            success
            lg
          />
          <SelectUi options={options} inputName="noValue_select" info />
          <SelectUi
            options={options}
            inputName="danger"
            value={options[3]}
            danger
          />
          <SelectUi options={options} inputName="noValue_select" warning />
          <SelectUi
            options={options}
            inputName="dark"
            value={options[3]}
            dark
          />

          <Title text="Multiple SelectBox: " primary />

          <SelectUi
            options={options}
            multiple
            inputName="multiSelect-no-default-val"
            primary
          />
          <SelectUi
            options={options}
            multiple
            inputName="multiSelect"
            values={[options[4], options[5]]}
          />
        </Flex>
      </Grid>
      <Grid gap={10} margin={{ mt: 40 }}>
        <Box>
          <Title text="ICON Checkbox: " success />
          <CheckboxUi label="check_1" inputname="check_1" />
          <CheckboxUi label="check_2" inputname="check_2" checked disabled />
          <CheckboxUi label="check_3" inputname="check_3" checked />
        </Box>
        <Box>
          <Title text="Filled Checkbox: " success />
          <CheckboxUi filled label="fillCheckbox" inputname="fillCheckbox" />
          <CheckboxUi
            filled
            label="fillCheckbox_disabled"
            inputname="fillCheckbox_disabled"
            disabled
          />
          <CheckboxUi
            filled
            label="fillCheckbox_default"
            inputname="fillCheckbox_default"
            checked
          />
        </Box>
        <Box>
          <Title text="SwitchBox: " success />
          <Flex column gap={10}>
            <CheckboxUi label="switch_1" inputname="switch_1" switchbox />
            <CheckboxUi
              label="switch_2"
              inputname="switch_2"
              switchbox
              disabled
            />
            <CheckboxUi
              label="switch_3"
              inputname="switch_3"
              switchbox
              checked={true}
            />
          </Flex>
        </Box>
      </Grid>

      <Grid gap={10} margin={{ mt: 40 }}>
        <Box>
          <Title text="Radio buttons : " success />
          <Flex column gap={5}>
            <RadioList
              radioOptions={radioOptions}
              inputname="radio_example"
              column
            />
          </Flex>
        </Box>
        <Box>
          <Title text="Radio buttons disabled: " success />
          <Flex column gap={5}>
            <RadioList
              radioOptions={radioOptions}
              inputname="radio_example_disabled"
              defaultValue={2}
              disabled
              column
            />
          </Flex>
        </Box>
        <Box>
          <Title text="Radio buttons with default value: " success />
          <Flex column gap={5}>
            <RadioList
              radioOptions={radioOptions}
              inputname="radio_example_default_val"
              defaultValue={2}
              column
            />
          </Flex>
        </Box>
      </Grid>
      <Grid gap={10} margin={{ mt: 40 }}>
        <Box>
          <Title text="Radio buttons  rows: " success />
          <RadioList radioOptions={radioOptions} inputname="row_radio_list" />
        </Box>
      </Grid>
      <Grid gap={10} margin={{ mt: 40 }}>
        <Box>
          <Title text="Radio buttons  with fieldset: " success />
          <Fieldset title="fieldset title" success>
            <RadioList
              radioOptions={radioOptions}
              inputname="row_radio_list_fieldset"
            />
          </Fieldset>
        </Box>
      </Grid>

      <Grid gap={10} margin={{ mt: 40 }}>
        <Box>
          <Title text="Textarea: " success />
          <TextareaUi id="textarea_1" name="textarea_1" />
        </Box>
        <Box>
          <Title text="Textarea disabled: " success />
          <TextareaUi
            id="disabled_textarea"
            name="disabled_textarea"
            defaultValue="this is textarea text value"
            disabled
          />
        </Box>
        <Box>
          <Title text="Textarea with default value:" success />
          <TextareaUi
            id="default_textarea"
            name="default_textarea"
            defaultValue="this is textarea text value"
            rows={40}
            info
          />
        </Box>
      </Grid>
    </>
  );
};

export default FormElementsPage;
