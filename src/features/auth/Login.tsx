import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";

interface LoginProps {}

const Login = (props: LoginProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="flex flex-col gap-5">
      <PasswordInput label={t("auth:password.login")} />
    </div>
  );
};

export default Login;
