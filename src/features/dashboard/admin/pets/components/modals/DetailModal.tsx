import { FormProvider } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import { useUpdateAppointment } from "@/hooks/useAppointment";
import Field from "@/components/shared/form/Field";
import MainButton from "@/components/shared/form/MainButton";
import GhostButton from "@/components/shared/form/GhostButton";
import AlertModal from "@/components/shared/common/AlertModal";
import Modal from "@/components/shared/common/modal";
import { formatDate, getAge } from "@/lib/utils";
import Section from "@/components/shared/common/modal/Section";
import type { AppointmentFormOutput } from "@/lib/schemas";
import PetName from "@/features/dashboard/components/appointment/PetName";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";
import PetBirthDate from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";
import OwnerFullName from "@/features/dashboard/components/appointment/OwnerFullName";
import OwnerPhone from "@/features/dashboard/components/appointment/OwnerPhone";
import OwnerFullNameSelector from "@/features/dashboard/components/appointment/OwnerFullNameSelector";
import OwnerPhoneSelector from "@/features/dashboard/components/appointment/OwnerPhoneSelector";

interface DetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pet: any;
  mode?: "viewing" | "editing";
  onEdit: () => void;
  onDelete: () => void;
  onUpdate: () => void;
  onCancel: () => void;
}

const DetailModal = ({
  open,
  onOpenChange,
  pet,
  mode = "viewing",
  onEdit,
  onDelete,
  onUpdate,
  onCancel,
}: DetailModalProps) => {
  const { t } = useTranslation(["field", "common", "database"]);

  const methods = useAppointmentForm();
  const { handleSubmit } = methods;

  const { mutateAsync, isPending } = useUpdateAppointment();

  const isViewing = mode === "viewing";
  const isEditing = mode === "editing";

  const onSubmit = async (data: AppointmentFormOutput) => {
    // if (!pet) return;
    // try {
    //   await mutateAsync({
    //     id: pet.id,
    //     data,
    //   });
    //   toast.success(t("database:status.updated"));
    //   onUpdate();
    // } catch (error) {
    //   toast.error(t("database:status.notUpdated"));
    //   throw new Error(DB_ERRORS.QUERY_FAILED, { cause: error });
    // }
  };

  return (
    <Modal
      open={open && !!pet}
      onOpenChange={onOpenChange}
      title={t("petDetails.petDetails")}
      body={
        pet && (
          <FormProvider {...methods}>
            <form id="pet-detail-form" onSubmit={handleSubmit(onSubmit)}>
              <Section className="grid-cols-1!">
                <Field label={t("field:lastVisit")}>21 Nov 2026</Field>
              </Section>

              <Section>
                {isEditing ? (
                  <PetName />
                ) : (
                  <Field label={t("field:petDetails.name")}>
                    {pet.petName}
                  </Field>
                )}

                {isEditing ? (
                  <PetBreed />
                ) : (
                  <Field label={t("field:petDetails.breed")}>{pet.breed}</Field>
                )}

                {isEditing ? (
                  <PetBirthDate />
                ) : (
                  <Field label={t("field:petDetails.birthDate")}>
                    {formatDate(pet.birthDate)} ({getAge(pet.birthDate)})
                  </Field>
                )}

                {isEditing ? (
                  <PetGender />
                ) : (
                  <Field label={t("field:petDetails.gender.gender")}>
                    {pet.gender}
                  </Field>
                )}

                {isEditing ? (
                  <PetSize />
                ) : (
                  <Field label={t("field:petDetails.size.size")}>
                    {pet.size}
                  </Field>
                )}

                {isEditing ? (
                  <PetWeight />
                ) : (
                  <Field label={t("field:petDetails.weight")}>
                    {pet.weight} {t("field:petDetails.weightUnit")}
                  </Field>
                )}
              </Section>

              {/* Owner details */}
              <Section>
                {isEditing ? (
                  <OwnerFullNameSelector />
                ) : (
                  <Field label={t("field:ownerDetails.fullName")}>
                    {pet.owner.fullName}
                  </Field>
                )}

                {isEditing ? (
                  <OwnerPhoneSelector />
                ) : (
                  <Field label={t("field:ownerDetails.phone")}>
                    {pet.owner.phone}
                  </Field>
                )}
              </Section>
            </form>
          </FormProvider>
        )
      }
      footer={
        <div className="flex gap-3 w-full">
          {isViewing ? (
            <MainButton className="flex-1" type="button" onClick={onEdit}>
              {t("common:actions.edit")}
            </MainButton>
          ) : (
            <MainButton className="flex-1" type="button" onClick={onUpdate}>
              {t("common:actions.update")}
            </MainButton>
          )}

          {isEditing && (
            <GhostButton className="flex-1" onClick={onCancel}>
              {t("common:actions.cancel")}
            </GhostButton>
          )}

          {isViewing && (
            <AlertModal
              triggerBtn={
                <GhostButton className="flex-1 text-red-600 hover:text-red-600/80">
                  {t("common:actions.delete")}
                </GhostButton>
              }
              actionBtnTitle={t("common:actions.delete")}
              cancelBtnTitle={t("common:actions.cancel")}
              title={
                <div className="flex gap-1">
                  <span>{t("common:actions.delete")}</span>
                  <span className="font-bold text-black">{pet?.petName}</span>
                  <span>?</span>
                </div>
              }
            />
          )}
        </div>
      }
    />
  );
};

export default DetailModal;
