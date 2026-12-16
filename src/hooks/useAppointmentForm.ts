import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  appointmentSchema,
  type AppointmentFormInput,
  type AppointmentFormOutput,
} from "@/lib/schemas";

interface UseAppointmentFormOptions {
  defaultValues?: Partial<AppointmentFormInput>;
}

// MOCK
const MOCK_DEFAULTS: AppointmentFormInput = {
  date: new Date(),
  time: new Date(),
  name: "Buddy",
  breed: "Golden Retriever",
  birthDate: new Date("2020-01-01"),
  gender: "male" as AppointmentFormInput["gender"],
  size: "medium" as AppointmentFormInput["size"],
  weight: 25,
  phone: "9123456789",
  fullName: "Ali Rezaei",
  service: "combined" as AppointmentFormInput["service"],
  combinedOptions: ["bath"] as AppointmentFormInput["combinedOptions"],
  coatCondition: "none" as AppointmentFormInput["coatCondition"],
  notes: "Test note",
  noteAcknowledged: true,
};

export const useAppointmentForm = ({
  defaultValues,
}: UseAppointmentFormOptions = {}) => {
  const methods = useForm<AppointmentFormInput, unknown, AppointmentFormOutput>(
    {
      resolver: zodResolver(appointmentSchema),
      mode: "onBlur",
      reValidateMode: "onChange",
      defaultValues: {
        // date: null,
        // time: null,

        // name: "",
        // breed: "",
        // birthDate: undefined,

        // gender: undefined,
        // size: undefined,
        // weight: undefined,
        // phone: "",
        // fullName: "",

        // service: undefined,
        // combinedOptions: [],
        // coatCondition: undefined,

        // notes: "",

        // noteAcknowledged: false,
        
        // ...defaultValues,

        ...MOCK_DEFAULTS,
      },
    },
  );

  return methods;
};
