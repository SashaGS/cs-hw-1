import css from "./BookingForm.module.css";
import { useId } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

interface OrderFormValues {
  username: string;
  email: string;
}
const initialValues: OrderFormValues = {
  username: "",
  email: "",
};

export default function BookingForm() {
  const fileldId = useId();
  return (
    <div className={css.form_card}>
      <h3 className={css.form_title}>Book your campervan now</h3>
      <p className={css.form_subtitle}>
        Stay connected! We are always ready to help you.
      </p>
      <Formik initialValues={initialValues} onSubmit={() => {}}>
        <Form className={css.reviwe_form}>
          <div className={css.input_wrapper}>
            <label htmlFor="username" className={css.floating_label}>
              Name*
            </label>
            <Field
              id="username"
              type="text"
              name="username"
              placeholder="Name*"
              className={css.input}
            />
          </div>
          <div className={css.input_wrapper}>
            <label htmlFor="email" className={css.floating_label}>
              email*
            </label>
            <Field
              id="email"
              type="text"
              name="email"
              placeholder="email*"
              className={css.input}
            />
          </div>
          <button type="submit" className={css.book_send}>
            {" "}
            Send
          </button>
        </Form>
      </Formik>
    </div>
  );
}
