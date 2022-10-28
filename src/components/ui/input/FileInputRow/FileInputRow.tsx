import React, { useState, useEffect, useRef } from "react";
import { Flex } from "styles/globalLayout";
import { convertBase64 } from "utils/file";
import FileInputUI from "../FileInputUI";
import FileAdd from "./FileAdd";
import FileEdit from "./FileEdit";

interface IFileInputRow {
  id?: string;
  src?: string;
  inputName?: string;
}
const FileInputRow = (props: IFileInputRow) => {
  const fileRef = useRef() as React.MutableRefObject<any>;
  const [file, setFile] = useState<any>();
  const [fileName, setFileName] = useState<string>("");

  const handleFileChange = (e: any) => {
    console.log("file onchange ...");
    const files = e.target.files;
    if (files.length > 0) {
      const isNotAllowed = checkImageExtension(files[0], props.inputName!);
      if (isNotAllowed) {
        alert("not allowed file");
      } else {
        const file = files[0];
        const fileName = files[0].name;
        setFileName(fileName);
        convertBase64(file, (val) => setFile(val));
      }
    }
  };

  const handleDeleteFile = (e: any) => {
    setFile(null);
    setFileName("");
    if (fileRef.current) {
      if (fileRef.current.files.length > 0) {
        fileRef.current.value = null; // clear previous files object
      }
    }
  };

  const checkImageExtension = (file: File, name: string) => {
    const fileType = file.type;
    const fileExtension = fileType.split("/")[1];

    let msg: string | undefined | null = null;
    let isValid = false;
    const allowedExtensions = ["jpg", "jpeg", "png", "pdf"];

    allowedExtensions.forEach((extension) => {
      if (fileExtension === extension) {
        isValid = true;
      }
    });

    if (!isValid) {
      msg = "jpg, jpeg, png 형식의 이미지만 등록됩니다.";
    } else {
      console.log(name);
    }
    return msg;
  };

  useEffect(() => {
    setFile(props.src);
  }, [props.src]);
  return (
    <Flex yCenter gap={20}>
      <FileInputUI
        id={props.id}
        ref={fileRef}
        file={file}
        inputname="file_input_example"
        secondary
        onChange={handleFileChange}
      />
      <div>
        {file ? (
          <FileEdit
            src={file}
            fileName={fileName}
            onClick={(e: any) => handleDeleteFile(e)}
          />
        ) : (
          <FileAdd />
        )}
      </div>
    </Flex>
  );
};

export default FileInputRow;
