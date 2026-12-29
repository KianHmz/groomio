import z from "zod";
import { IRAN } from "../constants";
import i18n from "@/i18n";

const { t } = i18n;

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/\D/g, ""))
  .pipe(z.string().regex(IRAN.regex, t("validation:iranPhone")))
  .transform((v) => `${IRAN.code}${v}`);

const email = z
  .email(t("validation:email", { field: t("field:ownerDetails.email") }))
  .trim()
  .toLowerCase()
  .max(
    254,
    t("validation:maxLength", {
      field: t("field:ownerDetails.email"),
      max: 254,
    }),
  );

export const registerSchema = z
  .object({
    // phone,
    email,
    fullName: z
      .string()
      .trim()
      .min(
        3,
        t("validation:minLength", {
          field: t("field:ownerDetails.fullName"),
          min: 3,
        }),
      )
      .max(
        80,
        t("validation:maxLength", {
          field: t("field:ownerDetails.fullName"),
          max: 80,
        }),
      )
      .regex(
        /^[A-Za-z\u0600-\u06FF\u200C\s'-]+$/,
        t("validation:alphabetic", { field: t("field:ownerDetails.password") }),
      ),

    password: z
      .string()
      .min(
        8,
        t("validation:minLength", {
          field: t("field:ownerDetails.password"),
          min: 8,
        }),
      )
      .regex(
        /[A-Za-z]/,
        t("validation:alphabetic", { field: t("field:ownerDetails.password") }),
      )
      .regex(
        /[0-9]/,
        t("validation:numeric", { field: t("field:ownerDetails.password") }),
      ),
    passwordConfirmation: z.string(),
  })
  .refine((v) => v.password === v.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: t("validation:confirm", {
      field: t("field:ownerDetails.password"),
    }),
  });

export const loginSchema = z.object({
  // phone,
  email,
  password: z
    .string()
    .min(
      1,
      t("validation:required", { field: t("field:ownerDetails.password") }),
    ),
});

export type RegisterInput = z.input<typeof registerSchema>;
export type RegisterOutput = z.output<typeof registerSchema>;

export type LoginInput = z.input<typeof loginSchema>;
export type LoginOutput = z.output<typeof loginSchema>;
