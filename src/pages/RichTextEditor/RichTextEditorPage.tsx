import TextEditor from "components/ui/textEditor/TextEditor";
import { Title } from "components/ui/typography/typography";
import React from "react";
import { Container, Grid } from "styles/globalLayout";

const RichTextEditorPage = () => {
  return (
    <Container>
      <Title
        text="Rich text editor using draftjs & react-draft-wysiwyg"
        info
        lg
      />
      <Grid>
        <TextEditor />
      </Grid>
    </Container>
  );
};

export default RichTextEditorPage;
