import { useTranslation } from "react-i18next";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import { formatDate, formatTime } from "@/lib/utils";
import Modal from "@/components/shared/common/modal";
import Section from "@/components/shared/common/modal/Section";
import Field from "@/components/shared/form/Field";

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
      title={t("field:appointmentDetails")}
      body={
        <div className="flex flex-col pb-2">
          <Section>
            <Field label={t("field:status.status")}>{appointment.status}</Field>
          </Section>

          <Section>
            <Field label={t("field:dateTime.date")}>
              {formatDate(appointment.date)}
            </Field>

            <Field label={t("field:dateTime.time")}>
              {formatTime(appointment.time)}
            </Field>
          </Section>

          <Section>
            <Field label={t("field:petDetails.name")}>
              {appointment.petName}
            </Field>
          </Section>

          <Section className="grid-cols-1!">
            <Field label={t("field:coatCondition.coatCondition")}>
              {appointment.coatCondition}
            </Field>
          </Section>

          <Section className="grid-cols-1! gap-y-1!">
            <Field label={t("field:service.service")}>
              <ServiceBadges service={services} />
            </Field>
          </Section>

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
