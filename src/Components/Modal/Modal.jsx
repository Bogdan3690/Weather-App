import { ErrorMessage, Field, Form, Formik } from "formik";
import { useId } from "react";
import { createPortal } from "react-dom";
import * as Yup from "yup";
import { CloseBtn, ModalContent, Wrapper } from "./Modal.styled";


const RegisterSchema = Yup.object().shape({
  username: Yup.string()
    .min(2, "Too Short!")
    .max(10, "Too Long!")
    .required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  message: Yup.string()
    .min(2, "Too Short!")
    .max(10, "Too Long!")
    .required("Required"),
  level: Yup.string().oneOf(["good", "bad"]),
});

const initialValues = {
  username: "",
  email: "",
  message: "",
  level: "",
};

export const Modal = ({ onClose }) => {
  const nameFieldId = useId();
  const emailFieldId = useId();
  const messageFieldId = useId();
  const levelFieldId = useId();

  const handleSubmit = (values, actions) => {
    actions.resetForm();
  };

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

            <div>
              <label htmlFor={messageFieldId}>Message</label>
              <Field as="textarea" name="message" id={messageFieldId} />
              <ErrorMessage
                component="span"
                name="message"
              />
            </div>

            <div>
              <label htmlFor={levelFieldId}>Service level</label>
              <Field as="select" name="level" id={levelFieldId}>
                <option value=""></option>
                <option value="good">good</option>
                <option value="bad">bad</option>
              </Field>
              <ErrorMessage
                component="span"
                name="level"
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
