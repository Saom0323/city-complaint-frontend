import { useState } from "react";

import { getErrorMessage } from "../api/client";

/**
 * Form state, validation and sending.
 * `validate` returns an object with one message per wrong field.
 */
export default function useForm({ initial, validate, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function field(name) {
    return {
      name,
      value: values[name],
      error: errors[name],
      onChange: (event) => {
        setValues({ ...values, [name]: event.target.value });
        setErrors({ ...errors, [name]: undefined });
      },
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const found = validate(values);
    setErrors(found);
    const firstWrong = Object.keys(found)[0];
    if (firstWrong) {
      event.currentTarget.elements[firstWrong]?.focus();
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors({ form: getErrorMessage(error) });
    } finally {
      setSubmitting(false);
    }
  }

  return { values, field, formError: errors.form, submitting, handleSubmit };
}
