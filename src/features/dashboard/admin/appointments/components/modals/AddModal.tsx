import { FormProvider } from "react-hook-form";
import { useTranslation } from "react-i18next";
import MainButton from "@/components/shared/form/MainButton";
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
import Modal from "@/components/shared/common/modal";
import PetName from "@/features/dashboard/components/appointment/PetNameSelector";
import OwnerFullName from "@/features/dashboard/components/appointment/OwnerFullNameSelector";
import GhostButton from "@/components/shared/form/GhostButton";
import { useCreateAppointment } from "@/hooks/useAppointment";
import { toast } from "sonner";
import { DB_ERRORS } from "@/lib/constants";
import { useAppointmentForm } from "@/hooks/useAppointmentForm";
import Section from "@/components/shared/common/modal/Section";

interface AddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddModal = ({ open, onOpenChange }: AddModalProps) => {
  const { t } = useTranslation([
    "common",
    "adminDashboard",
    "field",
    "database",
  ]);

  // const methods = useAppointmentForm();

  // const { handleSubmit, reset } = methods;

  // const { mutateAsync, isPending } = useCreateAppointment();

  // const onSubmit = async (data: AppointmentFormOutput) => {
  const onSubmit = async (data: null) => {
    // try {
    //   await mutateAsync(data);
    //   toast.success(t("database:status.created"));
    //   reset();
    // } catch (error) {
    //   toast.error(t("database:status.notCreated"));
    //   throw new Error(DB_ERRORS.QUERY_FAILED, { cause: error });
    // }
  };

  return (
    <Modal
      size="2xl"
      open={open}
      onOpenChange={onOpenChange}
      title={t("adminDashboard:appointment.newAppointment")}
      body={
        // <FormProvider {...methods}>
          // <form id="add-appointment-form" onSubmit={handleSubmit(onSubmit)}>
          <form id="add-appointment-form">
            <Section>
              <Date />
              <Time />
            </Section>

            <Section>
              <PetName />
              <PetBreed />
              <PetBirthDate />
              <PetGender />
              <PetSize />
              <PetWeight />
            </Section>

            <Section>
              <OwnerFullName />
              <OwnerPhone />
            </Section>

            <Section gridColsNum={1}>
              <Service />
            </Section>

            <Section gridColsNum={1}>
              <CoatCondition />
            </Section>

            <Section gridColsNum={1}>
              <Notes />
            </Section>
          </form>
        // </FormProvider>
      }
      footer={
        <div className="flex gap-3 w-full">
          <MainButton
            type="submit"
            form="add-appointment-form"
            className="flex-1"
            // disabled={isPending}
          >
            {/* {isPending ? t("common:status.pleaseWait") : t("common:actions.add")} */}
            smth
          </MainButton>

          <GhostButton
            className="flex-1"
            // disabled={isPending}
            // onClick={() => reset()}
          >
            {t("common:actions.clear")}
          </GhostButton>
        </div>
      }
    />
  );
};

export default AddModal;
