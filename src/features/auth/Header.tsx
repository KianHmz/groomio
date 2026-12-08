import { useTranslation } from "react-i18next";

interface HeaderProps {}

const Header = (props: HeaderProps) => {
  const { t } = useTranslation(["auth", "common"]);

  return (
<<<<<<< HEAD
    <div className="flex flex-col items-center gap-4 text-center mb-4 mt-1">
=======
    <div className="flex flex-col items-center gap-4 text-center mb-5 mt-1">
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sage/60 text-3xl font-bold text-dark-brown shadow-sm ring-1 ring-dark-brown/10">
        G
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-medium uppercase tracking-widest text-dark-brown/60">
<<<<<<< HEAD
          {t("auth:WelcomeTo")}
=======
          {t("WelcomeTo")}
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
        </p>
        <h1
          id="auth-heading"
          className="text-3xl font-bold tracking-tight text-dark-brown"
        >
          {t("common:groomio")}
        </h1>
      </div>
    </div>
  );
};

export default Header;
