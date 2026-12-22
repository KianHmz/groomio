import { useTranslation } from "react-i18next";
import RequestItem from "../../appointments/components/RequestItem";
import DetailModal from "../../appointments/components/modals/DetailModal";
import { useState } from "react";
import CountBadge from "@/features/dashboard/components/CountBadge";
import type { AppointmentFormOutput } from "@/lib/schemas";

interface PendingRequestsProps {}

const MOCK_REQUESTS: (AppointmentFormOutput & { id: string })[] = [
  // const MOCK_REQUESTS = [
  {
    id: "1",
    date: undefined,
    time: undefined,
    name: "Sushi",
    breed: "shitzo",
    birthDate: new Date(2013, 0, 5),
    gender: "female",
    size: "small",
    weight: 2,
    fullName: "Sami",
    phone: "9121234567",
    service: "combined",
    combinedOptions: ["haircut", "bath", "deMatting"],
    coatCondition: "medium",
    notes: "Sensitive around ears — slow with clippers.",
    noteAcknowledged: true,
  },
  {
    id: "2",
    date: undefined,
    time: undefined,
    name: "Pooky",
    breed: "Pomer",
    birthDate: new Date(2013, 0, 5),
    gender: "male",
    size: "medium",
    weight: 6,
    fullName: "Alireza Khoo",
    phone: "9121234567",
    service: "clipperCut",
    combinedOptions: [],
    coatCondition: "medium",
    notes: "",
    noteAcknowledged: true,
  },
  // ...
];

const PendingRequests = (props: PendingRequestsProps) => {
  const { t } = useTranslation(["adminDashboard", "database"]);

  const [modal, setModal] = useState<
    (AppointmentFormOutput & { id: string }) | null
  >(null);

  const [modalMode, setModalMode] = useState<
    "viewing" | "approving" | "editing"
  >("approving");

  const handleEdit = () => {
    setModalMode((m) =>
      m === "editing" || m === "approving" ? "viewing" : "editing",
    );
  };

  const handleUpdate = () => {
    setModal(null);
    setModalMode("viewing");
  };

  return (
    <div className="flex flex-col">
      <div className="flex justify-between my-3">
        <h2 className="text-2xl text-dark-brown font-extrabold">
          {t("adminDashboard:home.pendingRequests")}
        </h2>
        <div className="flex items-center">
          <div className="bg-orange-600 w-2 h-2 rounded-full animate-[pulse_0.8s_ease-in-out_infinite] shadow-[0_0_8px_2px_rgba(234,88,12,0.8)]"></div>
          <CountBadge count={MOCK_REQUESTS.length} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        {MOCK_REQUESTS.map((appo) => (
          <RequestItem
            key={appo.name}
            {...appo}
            onClick={() => setModal(appo)}
          />
        ))}
      </div>

      <DetailModal
        open={!!modal}
        onOpenChange={(v) => !v && setModal(null)}
        appointment={modal}
        mode={modalMode}
        onEdit={handleEdit}
        onUpdate={handleUpdate}
        onCancel={() => setModalMode("viewing")}
      />
    </div>
  );
};

export default PendingRequests;
