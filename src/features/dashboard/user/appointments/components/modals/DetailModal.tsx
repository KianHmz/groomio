// src/features/user-appointments/components/DetailModal.tsx
import { useTranslation } from "react-i18next";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import { formatDate, formatTime, getAge } from "@/lib/utils";
import Modal from "@/components/shared/common/modal";
import Section from "@/components/shared/common/modal/Section";
import Field from "@/components/shared/form/Field";
import PetName from "@/features/dashboard/components/appointment/PetName";

interface DetailModalProps {
  appointment: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DetailModal = ({ appointment, open, onOpenChange }: DetailModalProps) => {
  const { t } = useTranslation(["field"]);

  if (!appointment) return null;

  const services =
    appointment.service === "clipperCut"
      ? [t("field:service.clipperCut")]
      : appointment.combinedOptions.map((opt) =>
          t(`field:service.combined.${opt}`),
        );

  return (
    <Modal
      size="xl"
      open={open}
      onOpenChange={onOpenChange}
      title={t("field:appointment.details", "Appointment Details")}
      body={
        <div className="flex flex-col pb-2">
          {/* Status */}
          <Section>
            <Field label={t("field:status.status")}>{appointment.status}</Field>
          </Section>

          {/* Appointment */}
          <Section>
            <Field label={t("field:dateTime.date")}>
              {formatDate(appointment.date)}
            </Field>

            <Field label={t("field:dateTime.time")}>
              {formatTime(appointment.time)}
            </Field>
          </Section>

          {/* Pet */}
          <Section>
            <Field label={t("field:petDetails.name")}>
              {appointment.petName}
            </Field>

            <Field label={t("field:petDetails.breed")}>
              {appointment.breed}
            </Field>

            <Field label={t("field:petDetails.birthDate")}>
              {getAge(appointment.birthDate)}
            </Field>

            <Field label={t("field:petDetails.gender.gender")}>
              {appointment.gender}
            </Field>

            <Field label={t("field:petDetails.size.size")}>
              {appointment.size}
            </Field>

            <Field label={t("field:petDetails.weight")}>
              {appointment.weight}
            </Field>
          </Section>

          {/* Coat condition */}
          <Section className="grid-cols-1!">
            <Field label={t("field:coatCondition.coatCondition")}>
              {appointment.coatCondition}
            </Field>
          </Section>

          {/* Service */}
          <Section className="grid-cols-1! gap-y-1!">
            <Field label={t("field:service.service")}>
              <ServiceBadges service={services} />
            </Field>
          </Section>

          {/* Notes */}
          {appointment.notes && (
            <Section className="grid-cols-1!">
              <Field label={t("field:notes")}>{appointment.notes}</Field>
            </Section>
          )}
        </div>
      }
    />
  );
};

export default DetailModal;
