import { useTranslation } from "react-i18next";
import SectionHeader from "@/features/reservation/components/SectionHeader";
import OwnerFullName from "@/features/dashboard/components/appointment/OwnerFullNameSelector";
import OwnerPhone from "@/features/dashboard/components/appointment/OwnerPhone";

interface OwnerDetailsProps {}

const OwnerDetails = (props: OwnerDetailsProps) => {
  const { t } = useTranslation("reservation");

  return (
    <section className="space-y-5">
      <SectionHeader
        number="02"
        title={t("ownerDetails.title")}
        description={t("ownerDetails.description")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <OwnerFullName />
        <OwnerPhone />
      </div>
      
    </section>
  );
};

export default OwnerDetails;
