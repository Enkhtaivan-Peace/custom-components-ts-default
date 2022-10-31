import CkEditor from "components/ui/ckEditor/CkEditor";
import TextEditor from "components/ui/textEditor/TextEditor";
import { Title } from "components/ui/typography/typography";
import React from "react";
import { Container, Grid } from "styles/globalLayout";

const RichTextEditorPage = () => {
  return (
    <Container>
      <Title text="Rich text editor using ckEditor4" info lg />
      <Grid>
        <CkEditor />
      </Grid>
      {/* <Title text="Rich text editor using draftJs" info lg />
      <Grid>
        <TextEditor />
      </Grid> */}
    </Container>
  );
};

export default RichTextEditorPage;
