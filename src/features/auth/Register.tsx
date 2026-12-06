import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";
import NameInput from "./components/NameInput";

interface RegisterProps {}

const Register = (props: RegisterProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="flex flex-col gap-5">
      <NameInput />
      <PasswordInput label={t("password.register")} />
      <PasswordInput label={t("passwordConfirm.title")} />
    </div>
  );
};

export default Register;
