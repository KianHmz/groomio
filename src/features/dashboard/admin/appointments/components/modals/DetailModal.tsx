import { useEffect } from "react";
import { toAppointmentFormInput } from "@/lib/mappers/appointment";
import { FormProvider } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import { useUpdateAppointment } from "@/hooks/useAppointment";
import Field from "@/components/shared/form/Field";
import MainButton from "@/components/shared/form/MainButton";
import GhostButton from "@/components/shared/form/GhostButton";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import Date from "@/features/dashboard/components/appointment/Date";
import Time from "@/features/dashboard/components/appointment/Time";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";
import PetBirthDate from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";
import OwnerPhone from "@/features/dashboard/components/appointment/OwnerPhone";
import Service from "@/features/dashboard/components/appointment/Service";
import CoatCondition from "@/features/dashboard/components/appointment/CoatCondition";
import Notes from "@/features/dashboard/components/appointment/Notes";
import AlertModal from "@/components/shared/common/AlertModal";
import Modal from "@/components/shared/common/modal";
import { formatDate, formatTime, getAge } from "@/lib/utils";
import Section from "@/components/shared/common/modal/Section";
import type { AppointmentFormOutput } from "@/lib/schemas";
import PetName from "@/features/dashboard/components/appointment/PetName";
import OwnerFullNameSelector from "@/features/dashboard/components/appointment/OwnerFullNameSelector";
import PetNameSelector from "@/features/dashboard/components/appointment/PetNameSelector";
import OwnerPhoneSelector from "@/features/dashboard/components/appointment/OwnerPhoneSelector";

interface DetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  appointment: (AppointmentFormOutput & { id: string }) | null;
  mode?: "viewing" | "approving" | "editing";
  onEdit: () => void;
  onUpdate: () => void;
  onCancel: () => void;
}

const DetailModal = ({
  open,
  onOpenChange,
  appointment,
  mode = "viewing",
  onEdit,
  onCancel,
}: DetailModalProps) => {
  const { t } = useTranslation(["field", "common", "database"]);

  const methods = useAppointmentForm();
  const { handleSubmit, reset } = methods;

  const { mutateAsync, isPending } = useUpdateAppointment();

  useEffect(() => {
    if (appointment && open) {
      reset(toAppointmentFormInput(appointment));
    }
  }, [appointment, open, reset]);

  const isViewing = mode === "viewing";
  const isEditing = mode === "editing";
  const isApproving = mode === "approving";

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

  const services = appointment
    ? appointment.service === "clipperCut"
      ? [t("field:service.clipperCut")]
      : appointment.combinedOptions.map((option) =>
          t(`field:service.combined.${option}`),
        )
    : [];

  return (
    <Modal
      open={open && !!appointment}
      onOpenChange={onOpenChange}
      title={appointment?.fullName}
      body={
        appointment && (
          <FormProvider {...methods}>
            <form
              id="appointment-detail-form"
              onSubmit={handleSubmit(onSubmit)}
            >
              {/* Date & Time */}
              <Section>
                {isEditing || isApproving ? (
                  <Date />
                ) : (
                  <Field label={t("field:dateTime.date")}>
                    {formatDate(appointment.date)}
                  </Field>
                )}

                {isEditing || isApproving ? (
                  <Time />
                ) : (
                  <Field label={t("field:dateTime.time")}>
                    {formatTime(appointment.time)}
                  </Field>
                )}
              </Section>

              {/* Pet details */}
              <Section>
                {isEditing ? (
                  <PetNameSelector />
                ) : (
                  <Field label={t("field:petDetails.name")}>
                    {appointment.name}
                  </Field>
                )}

                {isEditing ? (
                  <PetBreed disabled />
                ) : (
                  <Field label={t("field:petDetails.breed")}>
                    {appointment.breed}
                  </Field>
                )}

                {isEditing ? (
                  <PetBirthDate disabled />
                ) : (
                  <Field label={t("field:petDetails.birthDate")}>
                    {formatDate(appointment.birthDate)} ({getAge(appointment.birthDate)})
                  </Field>
                )}

                {isEditing ? (
                  <PetGender disabled />
                ) : (
                  <Field label={t("field:petDetails.gender.gender")}>
                    {appointment.gender}
                  </Field>
                )}

                {isEditing ? (
                  <PetSize disabled />
                ) : (
                  <Field label={t("field:petDetails.size.size")}>
                    {appointment.size}
                  </Field>
                )}

                {isEditing ? (
                  <PetWeight disabled />
                ) : (
                  <Field label={t("field:petDetails.weight")}>
                    {appointment.weight} {t("field:petDetails.weightUnit")}
                  </Field>
                )}
              </Section>

              {/* Owner details */}
              <Section>
                {isEditing ? (
                  <OwnerFullNameSelector />
                ) : (
                  <Field label={t("field:ownerDetails.fullName")}>
                    {appointment.fullName}
                  </Field>
                )}

                {isEditing ? (
                  <OwnerPhoneSelector />
                ) : (
                  <Field label={t("field:ownerDetails.phone")}>
                    {appointment.phone}
                  </Field>
                )}
              </Section>

              {/* Coat condition */}
              <Section className="grid-cols-1!">
                {isEditing ? (
                  <CoatCondition />
                ) : (
                  <Field label={t("field:coatCondition.coatCondition")}>
                    {appointment.coatCondition}
                  </Field>
                )}
              </Section>

              {/* Service */}
              <Section className="grid-cols-1! gap-y-1!">
                {isEditing ? (
                  <Service />
                ) : (
                  <Field label={t("field:service.service")}>
                    <ServiceBadges service={services} />
                  </Field>
                )}
              </Section>

              {/* Notes */}
              <Section className="grid-cols-1!">
                {isEditing ? (
                  <Notes />
                ) : (
                  <Field label={t("field:notes")}>{appointment.notes}</Field>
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
            <MainButton
              className="flex-1"
              type="submit"
              form="appointment-detail-form"
              disabled={isPending}
            >
              {isPending
                ? t("common:status.pleaseWait")
                : isApproving
                  ? t("common:actions.approve")
                  : t("common:actions.update")}
            </MainButton>
          )}

          {isApproving || isEditing ? (
            <GhostButton className="flex-1" onClick={onCancel}>
              {t("common:actions.cancel")}
            </GhostButton>
          ) : (
            ""
          )}

          {isViewing && (
            <AlertModal
              triggerBtn={
                <GhostButton
                  className="flex-1 text-red-600 hover:text-red-600/80"
                  disabled={isPending}
                >
                  {t("common:actions.delete")}
                </GhostButton>
              }
              actionBtnTitle={t("common:actions.delete")}
              cancelBtnTitle={t("common:status.cancel")}
              // title={`${t("common:actions.delete")} ${appointment?.fullName} request?`}
              title={
                <div className="flex gap-1">
                  <span>{t("common:actions.delete")}</span>
                  <span className="font-bold text-black">
                    {appointment?.fullName}
                  </span>
                  <span className="lowercase">
                    {t("common:actions.appointment")}?
                  </span>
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
