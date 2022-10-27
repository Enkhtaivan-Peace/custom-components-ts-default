import { useForm } from "components/parts/form/useForm";
import Box from "components/ui/box/Box";
import { Title } from "components/ui/typography/typography";
import React, { FC, useState } from "react";
import { Flex } from "styles/globalLayout";
import MultiStepForm from "components/ui/multiStepForm/MultiStepForm";
import "./_forminput.css";
import MultiStepFormUi from "components/ui/multiStepForm/MultiStepFormUi";
interface IUserForm {
  username: string | number | readonly string[] | undefined;
  email: string | number | readonly string[] | undefined;
  birthday: string | number | readonly string[] | undefined;
  password: string | number | readonly string[] | undefined;
  confirmPassword: string | number | readonly string[] | undefined;
}
interface IFormErrors extends IUserForm {}
const FormPage: FC = () => {
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [values, setValues] = useState<IUserForm>({
    username: "",
    email: "",
    birthday: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<any | {}>({
    username: null,
    email: null,
    birthday: null,
    password: null,
    confirmPassword: null,
  });

  const inputs = [
    {
      id: 1,
      name: "username",
      type: "text",
      placeholder: "Username",
      errorMessage:
        "Username should be 3-16 characters and shouldn't include any special character!",
      label: "Username",
      pattern: "^[A-Za-z0-9]{3,16}$",
      required: true,
    },
    {
      id: 2,
      name: "email",
      type: "email",
      placeholder: "Email",
      errorMessage: "It should be a valid email address!",
      label: "Email",
      required: true,
    },
    {
      id: 3,
      name: "birthday",
      type: "date",
      placeholder: "Birthday",
      label: "Birthday",
    },
    // {
    //   id: 4,
    //   name: "password",
    //   type: "password",
    //   placeholder: "Password",
    //   errorMessage:
    //     "Password should be 8-20 characters and include at least 1 letter, 1 number and 1 special character!",
    //   label: "Password",
    //   pattern: `^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,20}$`,
    //   required: true,
    // },
    // {
    //   id: 5,
    //   name: "confirmPassword",
    //   type: "password",
    //   placeholder: "Confirm Password",
    //   errorMessage: "Passwords don't match!",
    //   label: "Confirm Password",
    //   pattern: values.password,
    //   required: true,
    // },
  ];
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  React.useEffect(() => {
    if (Object.keys(errors).length === 0 && isSubmit) {
      console.log("end===>", values);
    }
  }, []);

  const validate = (values: any) => {
    const errors: any = {};
    const regex: RegExp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!values.username) {
      errors.username = "username is required";
    }

    if (!values.email) {
      errors.email = "email is required";
    } else if (!regex.test(values.email)) {
      errors.email = "this is not valid email format!";
    }

    if (!values.birthday) {
      errors.birthday = "birthday is required";
    }

    if (!values.password) {
      errors.password = "password is required";
    } else if (values.password.length < 4) {
      errors.password = "password must be more than 4 characters";
    } else if (values.password.length > 10) {
      errors.password = "password cannot exceed more than 10 characters";
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = "confirmPassword is required";
    } else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = "password doesnt match each others";
    }
    return errors;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    setErrors(validate(values));
    setIsSubmit(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log(`formData: `, data);
    console.log(`values state: `, values);
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        {Object.keys(errors).length === 0 && isSubmit ? (
          <div>success validation</div>
        ) : (
          <Flex gap={100}>
            <div>
              <Title sm text="form values state:" />
              <pre>{JSON.stringify(values, undefined, 2)}</pre>
            </div>
            <div>
              <Title sm text="errors state:" />
              <pre>{JSON.stringify(errors, undefined, 2)}</pre>
            </div>
          </Flex>
        )}

        <h1>Register</h1>
        <div className="forminput">
          <input
            id="username"
            name="username"
            placeholder="username"
            defaultValue={values.username}
            onChange={handleChange}
          />
          <p>{errors.username}</p>
        </div>
        <div className="forminput">
          <input
            id="email"
            name="email"
            placeholder="email"
            defaultValue={values.email}
            onChange={handleChange}
          />
          <p>{errors.email}</p>
        </div>
        <div className="forminput">
          <input
            id="birthday"
            name="birthday"
            placeholder="birthday"
            defaultValue={values.birthday}
            onChange={handleChange}
          />
          <p>{errors.birthday}</p>
        </div>
        <div className="forminput">
          <input
            id="password"
            name="password"
            placeholder="password"
            defaultValue={values.password}
            onChange={handleChange}
          />
          <p>{errors.password}</p>
        </div>
        <div className="forminput">
          <input
            id="confirmPassword"
            name="confirmPassword"
            placeholder="confirmPassword"
            defaultValue={values.confirmPassword}
            onChange={handleChange}
          />
          <p>{errors.confirmPassword}</p>
        </div>
        <button>Submit</button>
      </form>

      <Flex column margin={{ mt: 100 }}>
        <Title text="multi step form: " secondary />
        <Box shadow>
          <MultiStepFormUi />
        </Box>
      </Flex>
    </>
  );
};

export default FormPage;
