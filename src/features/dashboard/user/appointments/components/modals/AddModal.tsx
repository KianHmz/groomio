import { Controller, FormProvider } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import MainButton from "@/components/shared/form/MainButton";
import Service from "@/features/dashboard/components/appointment/Service";
import CoatCondition from "@/features/dashboard/components/appointment/CoatCondition";
import Notes from "@/features/dashboard/components/appointment/Notes";
import Modal from "@/components/shared/common/modal";
import GhostButton from "@/components/shared/form/GhostButton";
import { useCreateAppointment } from "@/hooks/useAppointment";
import { toast } from "sonner";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import Section from "@/components/shared/common/modal/Section";
import { Checkbox } from "@/components/ui/checkbox";
import { InfoIcon } from "lucide-react";
import { DB_ERRORS } from "@/lib/constants";
import type { AppointmentFormOutput } from "@/lib/schemas";
import PetNameSelector from "@/features/dashboard/components/appointment/PetNameSelector";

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
  const { handleSubmit, reset, control, watch } = methods;
  const { mutateAsync, isPending } = useCreateAppointment();

  const noteAcknowledged = watch("noteAcknowledged");

  const onReset = () => {
    reset();
  };

  const onSubmit = async (data: AppointmentFormOutput) => {
    try {
      // await mutateAsync(data);
      onOpenChange(false);
      onReset();
      toast.success(t("userDashboard:appointment.confirmation.description"));
    } catch (error) {
      toast.error(t("database:status.notCreated"));
      throw new Error(DB_ERRORS.QUERY_FAILED, { cause: error });
    }
  };

  return (
    <Modal
      size="xl"
      open={open}
      onOpenChange={onOpenChange}
      title={t("userDashboard:appointment.title")}
      body={
        <FormProvider {...methods}>
          <form id="add-appointment" onSubmit={handleSubmit(onSubmit)}>
            <Section>
              <PetNameSelector
                placeholder={t(
                  "userDashboard:pet.petDetails.selectHint",
                )}
              />
            </Section>

            <Section className="grid-cols-1!">
              <CoatCondition />
            </Section>

            <Section className="grid-cols-1! gap-y-1!">
              <Service
                clipperCutDescription={
                  <div>
                    <p>
                      {t(
                        "userDashboard:appointment.service.clipperCut.duration",
                      )}
                    </p>
                    <p className="text-red-700/60">
                      {t("userDashboard:appointment.service.clipperCut.note")}
                    </p>
                  </div>
                }
                combinedDescription={
                  <p>
                    {t("userDashboard:appointment.service.combined.duration")}
                  </p>
                }
              />
            </Section>

            <Section className="grid-cols-1!">
              <Notes
                placeholder={t("userDashboard:appointment.notes.placeholder")}
              />
            </Section>

            <Section className="grid-cols-1! bg-red-200! text-dark-brown border border-black/10">
              <div className="flex items-start gap-3 p-1">
                <InfoIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <div className="space-y-3">
                  <p className="text-sm font-bold">
                    <Trans
                      ns="userDashboard"
                      i18nKey="appointment.arrivalNote"
                      components={{ br: <br /> }}
                    />
                  </p>
                  <label
                    htmlFor="terms"
                    className="flex cursor-pointer items-center gap-2 text-sm font-medium"
                  >
                    <Controller
                      control={control}
                      name="noteAcknowledged"
                      render={({ field }) => (
                        <Checkbox
                          id="terms"
                          className="h-4 w-4 shrink-0 border-black"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      )}
                    />
                    <span>
                      {t("userDashboard:appointment.noteAcknowledged")}
                    </span>
                  </label>
                </div>
              </div>
            </Section>
          </form>
        </FormProvider>
      }
      footer={
        <div className="flex gap-3 w-full">
          <MainButton
            type="submit"
            form="add-appointment"
            className="flex-1"
            disabled={isPending || !noteAcknowledged}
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
