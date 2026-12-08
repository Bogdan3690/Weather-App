import { ErrorMessage, Field, Form, Formik } from "formik";
import { useId } from "react";
import { createPortal } from "react-dom";
import * as Yup from "yup";
import { CloseBtn, ModalContent, Wrapper } from "./Modal.styled";
import { useUser } from "../../context/userContext"


const RegisterSchema = Yup.object().shape({
  username: Yup.string()
    .min(2, "Too Short!")
    .max(10, "Too Long!")
    .required("Required"),
  email: Yup.string().email("Invalid email").required("Required")
});

const initialValues = {
  username: "",
  email: ""
};

export const Modal = ({ onClose }) => {
  const nameFieldId = useId();
  const emailFieldId = useId();
    const {logIn} = useUser()

  const handleSubmit = (values, actions) => {
    actions.resetForm();
    logIn(values.username)
    console.log(values)
    onClose()
  }

  
  const handleBgClick = (e) => {
    if (e.target === e.currentTarget){
        onClose();
    }
  }

  return createPortal(
    <Wrapper onClick={handleBgClick}>
      <ModalContent>
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={RegisterSchema}
        >
          <Form>
            <div>
              <label htmlFor={nameFieldId}>Username</label>
              <Field type="text" name="username" id={nameFieldId} />
              <ErrorMessage
                component="span"
                name="username"
              />
            </div>

            <div>
              <label htmlFor={emailFieldId}>Email</label>
              <Field type="email" name="email" id={emailFieldId} />
              <ErrorMessage
                component="span"
                name="email"
              />
            </div>

            <button type="submit">Submit</button>
          </Form>
        </Formik>
        <CloseBtn onClick={onClose}> X </CloseBtn>
      </ModalContent>
    </Wrapper>,
    document.body,
  );
};
