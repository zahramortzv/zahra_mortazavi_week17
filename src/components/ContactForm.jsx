
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactSchema } from "../validation/contactSchema";

function ContactForm({
  contact,
  contacts = [],
  onSubmit,
  onCancel,
  submitText = "ذخیره",
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    context: {
      contacts,
      currentContactId: contact?.id,
    },
    defaultValues: {
      name: contact?.name || "",
      lastName: contact?.lastName || "",
      email: contact?.email || "",
      phone: contact?.phone || "",
    },
  });

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="row">
        <label className="field">
          <span>نام</span>
          <input
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="form-error" role="alert">
              {errors.name.message}
            </p>
          )}
        </label>

        <label className="field">
          <span>نام خانوادگی</span>
          <input
            type="text"
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="form-error" role="alert">
              {errors.lastName.message}
            </p>
          )}
        </label>
      </div>

      <label className="field">
        <span>ایمیل</span>
        <input
          type="email"
          dir="ltr"
          {...register("email")}
        />
        {errors.email && (
          <p className="form-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </label>

      <label className="field">
        <span>شماره موبایل</span>
        <input
          type="text"
          inputMode="numeric"
          dir="ltr"
          maxLength={11}
          {...register("phone")}
        />
        {errors.phone && (
          <p className="form-error" role="alert">
            {errors.phone.message}
          </p>
        )}
      </label>

      <div className="actions">
        <button
          type="button"
          className="btn soft"
          onClick={onCancel}
        >
          انصراف
        </button>

        <button type="submit" className="btn primary">
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
