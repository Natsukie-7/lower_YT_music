import { NewInterface } from "./new";

type Form = NewInterface.Form;

const ValidateField = ["title", "description", "file"] as const;
type ValidateKeys = (typeof ValidateField)[number];

const DefaultValidatorFn = {
  NonEmptyString: (value: unknown) => {
    return typeof value === "string" && !!value.trim().length;
  },
};

type Rules = {
  [K in ValidateKeys]: (value: Form[K]) => boolean;
};

const Rules: Rules = {
  title: DefaultValidatorFn.NonEmptyString,
  description: DefaultValidatorFn.NonEmptyString,
  file(file) {
    if (!file) {
      return false;
    }

    if (!(file instanceof File)) {
      return false;
    }

    return file.type.startsWith("audio/");
  },
};

export default function ValidateNewForm(form: Form) {
  const invalidFields = ValidateField.filter((key) => {
    if (!(key in Rules)) {
      console.warn(`Rule not founded for entry ${key}`);
      return true;
    }

    const validator = Rules[key] as (value: (typeof form)[typeof key]) => boolean;
    const valid = validator(form[key]);
    return !valid;
  });

  const isValid = !invalidFields.length;

  return [isValid, invalidFields] as const;
}
