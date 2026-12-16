import StatusFilter from "../../components/StatusFilter";
import AppointmentItem from "./components/AppointmentItem";
import CountBadge from "../../components/CountBadge";
import Header from "./components/Header";
import { useEffect, useState } from "react";
import { STATUS } from "@/lib/constants";
import DetailModal from "./components/modals/DetailModal";
import AddModal from "./components/modals/AddModal";
import { useLocation } from "react-router";

interface UserAppointmentsProps {}

export const UserAppointments = (props: UserAppointmentsProps) => {
  const MOCK_APPOINTMENTS = [
    {
      id: "1",
      date: new Date(2025, 0, 3),
      time: new Date(2025, 0, 3, 11, 0),
      petName: "Bella",
      breed: "Golden Retriever",
      birthDate: new Date(2017, 0, 3),
      gender: "female",
      size: "large",
      weight: 28,
      ownerName: "John Dow",
      phone: "9121234567",
      service: "combined",
      combinedOptions: ["haircut", "bath", "deMatting"],
      coatCondition: "medium",
      notes: "Sensitive around ears — slow with clippers.",
      status: "pending",
    },
    {
      id: "2",
      date: new Date(2025, 0, 3),
      time: new Date(2025, 0, 3, 17, 30),
      petName: "Pinky",
      breed: "Husky",
      birthDate: new Date(2013, 0, 5),
      gender: "male",
      size: "large",
      weight: 28,
      ownerName: "Showoreoe",
      phone: "9121234567",
      service: "clipperCut",
      combinedOptions: [],
      coatCondition: "medium",
      notes: "",
      status: "approved",
    },
    {
      id: "3",
      date: new Date(2025, 0, 3),
      time: new Date(2025, 0, 3, 17, 30),
      petName: "Saggg",
      breed: "Husky",
      birthDate: new Date(2026, 10, 6),
      gender: "male",
      size: "large",
      weight: 28,
      ownerName: "Showoreoe",
      phone: "9121234567",
      service: "clipperCut",
      combinedOptions: [],
      coatCondition: "medium",
      notes: "",
      status: "rejected",
    },
    {
      id: "4",
      date: new Date(2025, 0, 3),
      time: new Date(2025, 0, 3, 17, 30),
      petName: "Pinky",
      breed: "Husky",
      birthDate: new Date(2013, 0, 5),
      gender: "male",
      size: "large",
      weight: 28,
      ownerName: "Showoreoe",
      phone: "9121234567",
      service: "clipperCut",
      combinedOptions: [],
      coatCondition: "medium",
      notes: "",
      status: "cancelled",
    },
    {
      id: "5",
      date: new Date(2025, 0, 3),
      time: new Date(2025, 0, 3, 17, 30),
      petName: "Pinky",
      breed: "Husky",
      birthDate: new Date(2013, 0, 5),
      gender: "male",
      size: "large",
      weight: 28,
      ownerName: "Showoreoe",
      phone: "9121234567",
      service: "clipperCut",
      combinedOptions: [],
      coatCondition: "medium",
      notes: "",
      status: "completed",
    },
  ];

  const location = useLocation();

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (location.state?.openAddModal) {
      setIsAddModalOpen(true);
    }
  }, [location.state]);

  const [activeStatuses, setActiveStatuses] = useState<string[]>([...STATUS]);
  const toggleStatus = (opt: string) => {
    setActiveStatuses((prev) =>
      prev.includes(opt) ? prev.filter((s) => s !== opt) : [...prev, opt],
    );
  };
  const filteredAppointments = MOCK_APPOINTMENTS.filter((appo) =>
    activeStatuses.includes(appo.status),
  );

  const [selectedAppointment, setSelectedAppointment] = useState<
    (typeof MOCK_APPOINTMENTS)[number] | null
  >(null);

  const handleAppointmentClick = (appo: (typeof MOCK_APPOINTMENTS)[number]) => {
    setSelectedAppointment(appo);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="flex flex-col flex-1 mt-6 gap-5">
      <Header onRequestAppointment={() => setIsAddModalOpen(true)} />

      <StatusFilter
        activeStatuses={activeStatuses}
        onToggleStatus={toggleStatus}
      />

      <div className="flex flex-col gap-3">
        <CountBadge className="self-end" count={filteredAppointments.length} />
        {filteredAppointments.map((appo) => (
          <AppointmentItem
            key={appo.id}
            appointment={appo}
            onClick={() => handleAppointmentClick(appo)}
          />
        ))}

        <DetailModal
          appointment={selectedAppointment}
          open={isDetailModalOpen}
          onOpenChange={setIsDetailModalOpen}
        />
        <AddModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
      </div>
    </div>
  );
};

export default UserAppointments;
