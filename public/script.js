var editor = CKEDITOR.replace("wysiwyg5", {
  allowedContent: {
    script: true,
    div: true,
    $1: {
      // This will set the default set of elements
      elements: CKEDITOR.dtd,
      attributes: true,
      styles: true,
      classes: true,
    },
  },
});

alert("ok");
