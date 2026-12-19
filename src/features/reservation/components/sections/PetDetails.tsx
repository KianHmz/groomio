import { useTranslation } from "react-i18next";
import SectionHeader from "@/features/reservation/components/SectionHeader";
import PetName from "@/features/dashboard/components/appointment/PetNameSelector";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";
import PetAge from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";

interface PetDetailsProps {}

const PetDetails = (props: PetDetailsProps) => {
  const { t } = useTranslation("reservation");

  return (
    <section className="space-y-5">
      <SectionHeader
        number="01"
        title={t("petDetails.title")}
        description={t("petDetails.description")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <PetName />
        <PetBreed />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <PetAge />
        <PetGender />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <PetSize />
        <PetWeight />
      </div>
    </section>
  );
};

export default PetDetails;
