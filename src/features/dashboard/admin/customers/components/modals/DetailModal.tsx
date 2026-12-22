import { useTranslation } from "react-i18next";
import Modal from "@/components/shared/common/modal";
import Section from "@/components/shared/common/modal/Section";
import Field from "@/components/shared/form/Field";
import MainButton from "@/components/shared/form/MainButton";
import GhostButton from "@/components/shared/form/GhostButton";
import AlertModal from "@/components/shared/common/AlertModal";
import PetCard from "./PetCard";
import OwnerFullName from "@/features/dashboard/components/appointment/OwnerFullName";
import type { AppointmentFormOutput } from "@/lib/schemas";
import { FormProvider } from "react-hook-form";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import { useUpdateAppointment } from "@/hooks/useAppointment";
import { useEffect } from "react";
import { toAppointmentFormInput } from "@/lib/mappers/appointment";
import OwnerPhone from "@/features/dashboard/components/appointment/OwnerPhone";

interface DetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer: any;
  mode?: "viewing" | "editing";
  onEdit: () => void;
  onDelete: () => void;
  onUpdate: () => void;
  onCancel: () => void;
}

const DetailModal = ({
  customer,
  open,
  onOpenChange,
  mode = "viewing",
  onEdit,
  onDelete,
  onCancel,
  onUpdate,
}: DetailModalProps) => {
  const { t } = useTranslation(["field", "common"]);

  const methods = useAppointmentForm();
  const { handleSubmit, reset } = methods;

  const { mutateAsync, isPending } = useUpdateAppointment();

  useEffect(() => {
    if (customer && open) {
      reset(toAppointmentFormInput(customer));
    }
  }, [customer, open, reset]);

  const isViewing = mode === "viewing";
  const isEditing = mode === "editing";

  const onSubmit = async (data: AppointmentFormOutput) => {
    // if (!appointment) return;
    // try {
    //   await mutateAsync({
    //     id: appointment.id,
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
      size="xl"
      open={open && !!customer}
      onOpenChange={onOpenChange}
      title={t("field:ownerDetails.ownerDetails")}
      body={
        customer && (
          <FormProvider {...methods}>
            <form action="">
              <div className="flex flex-col pb-2">
                <Section className="grid-cols-1!">
                  <Field label={t("field:lastVisit")}>21 Nov 2026</Field>
                </Section>

                <Section>
                  {isEditing ? (
                    <OwnerFullName />
                  ) : (
                    <Field label={t("field:ownerDetails.fullName")}>
                      {customer.fullName}
                    </Field>
                  )}

                  {isEditing ? (
                    <OwnerPhone />
                  ) : (
                    <Field label={t("field:ownerDetails.phone")}>
                      {customer.phone}
                    </Field>
                  )}
                </Section>

                <div className="flex items-center justify-between px-1 mt-1">
                  <h3 className="text-sm font-bold text-dark-brown">
                    {t("common:pets")}
                  </h3>
                  <span className="text-xs text-tan">
                    {customer.pet.length}{" "}
                    {customer.pet.length === 1
                      ? t("common:pet")
                      : t("common:pets")}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {customer.pet.map((opt) => (
                    <PetCard
                      key={opt.id}
                      mode={mode}
                      pet={opt}
                      defaultOpen={false}
                    />
                  ))}
                </div>
              </div>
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
                  <span className="font-bold text-black">
                    {customer?.fullName}
                  </span>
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
