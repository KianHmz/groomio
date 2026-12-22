import { FormProvider, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import MainButton from "@/components/shared/form/MainButton";
import Modal from "@/components/shared/common/modal";
import GhostButton from "@/components/shared/form/GhostButton";
import { useCreateAppointment } from "@/hooks/useAppointment";
import { toast } from "sonner";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import Section from "@/components/shared/common/modal/Section";
import { DB_ERRORS } from "@/lib/constants";
import type { AppointmentFormOutput } from "@/lib/schemas";
import OwnerFullName from "@/features/dashboard/components/appointment/OwnerFullName";
import OwnerPhone from "@/features/dashboard/components/appointment/OwnerPhone";
import PetName from "@/features/dashboard/components/appointment/PetName";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";
import PetBirthDate from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";

interface AddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddModal = ({ open, onOpenChange }: AddModalProps) => {
  const { t } = useTranslation([
    "common",
    "adminDashboard",
    "userDashboard",
    "field",
    "database",
  ]);

  const methods = useAppointmentForm();
  const { handleSubmit, reset, control } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "pets",
  });

  const { mutateAsync, isPending } = useCreateAppointment(); // useCreateCustomer??

  const onReset = () => {
    reset();
  };

  const onSubmit = async (data: AppointmentFormOutput) => {
    try {
      // await mutateAsync(data);
      onOpenChange(false);
      onReset();
      toast.success(
        t("database:status.fieldAdded", { field: t("common:customer") }),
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
      title={t("adminDashboard:customer.addCustomer")}
      body={
        <FormProvider {...methods}>
          <form id="add-customer" onSubmit={handleSubmit(onSubmit)}>
            {/* Owner details */}
            <Section>
              <OwnerFullName />
              <OwnerPhone />
            </Section>

            {/* Pets */}
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="space-y-4 relative p-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">
                    {t("common:pet")} {index + 1}
                  </h3>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-xs text-destructive hover:underline"
                  >
                    {t("common:actions.remove")}
                  </button>
                </div>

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
                    placeholder={t(
                      "userDashboard:pet.petDetails.birthDateHint",
                    )}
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
              </div>
            ))}

            {/* Add pet button */}
            <GhostButton
              type="button"
              className="w-full"
              onClick={() =>
                append({
                  name: "",
                  breed: "",
                  birthDate: "",
                  gender: "",
                  size: "",
                  weight: "",
                })
              }
            >
              + {t("userDashboard:pet.addpet")}
            </GhostButton>
          </form>
        </FormProvider>
      }
      footer={
        <div className="flex gap-3 w-full">
          <MainButton
            type="submit"
            form="add-customer"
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
