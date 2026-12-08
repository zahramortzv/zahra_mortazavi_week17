
import * as yup from "yup";

export const contactSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required("وارد کردن نام الزامی است"),

  lastName: yup
    .string()
    .trim()
    .required("وارد کردن نام خانوادگی الزامی است"),

  email: yup
    .string()
    .trim()
    .email("فرمت ایمیل معتبر نیست")
    .required("وارد کردن ایمیل الزامی است")
    .test(
      "unique-email",
      "این ایمیل قبلاً ثبت شده است",
      function (value) {
        const contacts = this.options.context?.contacts || [];
        const currentContactId =
          this.options.context?.currentContactId;

        if (!value) return true;

        return !contacts.some((contact) => {
          const sameEmail =
            contact.email?.trim().toLowerCase() ===
            value.trim().toLowerCase();

          const isDifferentContact =
            String(contact.id) !== String(currentContactId);

          return sameEmail && isDifferentContact;
        });
      }
    ),

  phone: yup
    .string()
    .required("وارد کردن شماره موبایل الزامی است")
    .matches(
      /^09\d{9}$/,
      "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"
    ),
});
