import * as React from "react";
import { CKEditor, CKEditorEventHandler } from "ckeditor4-react";
import * as PropTypes from "prop-types";
import { SmallText } from "../typography/typography";
import Box from "../box/Box";
import Textarea from "../textarea/Textarea";
import TextareaUi from "../textarea/TextareaUi";

function Editor() {
  const [data, setData] = React.useState("");
  const [testareadata, setTextArea] = React.useState("");
  const onEditorChange = (event: any) => {
    console.log(event.editor.config);
    let data = event.editor.getData();
    setData(data);
  };

  React.useEffect(() => {}, [data]);

  return (
    <Box>
      <CKEditor<{
        onCustomEvent: CKEditorEventHandler<"customEvent">;
      }>
        style={{ width: "100%" }}
        onCustomEvent={({ name }) => {
          console.log(name); // 'customEvent'
        }}
        onChange={(e) => onEditorChange(e)}
      />
      <SmallText text={"Preview:"} />
      <div dangerouslySetInnerHTML={{ __html: data }}></div>
    </Box>
  );
}

export default Editor;
