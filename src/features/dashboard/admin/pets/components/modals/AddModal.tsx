import { FormProvider } from "react-hook-form";
import { useTranslation } from "react-i18next";
import MainButton from "@/components/shared/form/MainButton";
import Modal from "@/components/shared/common/modal";
import PetName from "@/features/dashboard/components/appointment/PetName";
import GhostButton from "@/components/shared/form/GhostButton";
import { useCreateAppointment } from "@/hooks/useAppointment";
import { toast } from "sonner";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import Section from "@/components/shared/common/modal/Section";
import { DB_ERRORS } from "@/lib/constants";
import type { AppointmentFormOutput } from "@/lib/schemas";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";
import PetBirthDate from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";
import OwnerFullNameSelector from "@/features/dashboard/components/appointment/OwnerFullNameSelector";
import OwnerPhoneSelector from "@/features/dashboard/components/appointment/OwnerPhoneSelector";

interface AddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddModal = ({ open, onOpenChange }: AddModalProps) => {
  const { t } = useTranslation([
    "common",
    "userDashboard",
    "field",
    "database",
  ]);

  const methods = useAppointmentForm();
  const { handleSubmit, reset } = methods;
  const { mutateAsync, isPending } = useCreateAppointment(); // useCreatePet??

  const onReset = () => {
    reset();
  };

  const onSubmit = async (data: AppointmentFormOutput) => {
    try {
      // await mutateAsync(data);
      onOpenChange(false);
      onReset();
      toast.success(
        t("database:status.fieldAdded", { field: t("common:pet") }),
      );
    } catch (error) {
      toast.error(t("database:status.recordNotAdded"));
      throw new Error(DB_ERRORS.QUERY_FAILED, { cause: error });
    }
  };

  return (
    <Modal
      size="xl"
      open={open}
      onOpenChange={onOpenChange}
      title={t("userDashboard:pet.addpet")}
      body={
        <FormProvider {...methods}>
          <form id="add-pet" onSubmit={handleSubmit(onSubmit)}>
            <Section>
              <PetName
                placeholder={t("userDashboard:pet.petDetails.nameHint")}
              />
              <PetBreed
                placeholder={t("userDashboard:pet.petDetails.breedHint")}
              />
            </Section>

            <Section>
              <PetBirthDate
                placeholder={t("userDashboard:pet.petDetails.birthDateHint")}
              />
              <PetGender />
            </Section>

            <Section>
              <PetSize
                placeholder={t("userDashboard:pet.petDetails.sizeHint")}
              />
              <PetWeight
                placeholder={t("userDashboard:pet.petDetails.weightHint")}
              />
            </Section>

            {/* Owner details */}
            <Section>
              <OwnerFullNameSelector />

              <OwnerPhoneSelector />
            </Section>
          </form>
        </FormProvider>
      }
      footer={
        <div className="flex gap-3 w-full">
          <MainButton
            type="submit"
            form="add-pet"
            className="flex-1"
            disabled={isPending}
          >
            {isPending
              ? t("common:status.pleaseWait")
              : t("common:actions.submit")}
          </MainButton>

          <GhostButton
            className="flex-1"
            disabled={isPending}
            onClick={onReset}
          >
            {t("common:actions.clear")}
          </GhostButton>
        </div>
      }
    />
  );
};

export default AddModal;
