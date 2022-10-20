import { useForm } from "components/parts/form/useForm";
import React, { FC } from "react";
type Gender = "male" | "female" | "non-binary";

interface User {
  name: string;
  age: number;
  email: string;
  gender: Gender;
  password: string;
}
const FormPage: FC = () => {
  return <form onSubmit={() => console.log("...submitted")}></form>;
};

export default FormPage;
