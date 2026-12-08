import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";

interface LoginProps {}

const Login = (props: LoginProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="flex flex-col gap-5">
<<<<<<< HEAD
      <PasswordInput label={t("auth:password.login")} />
=======
      <PasswordInput label={t("password.login")} />
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
    </div>
  );
};

export default Login;
