import Header from "./components/Header";
import DayAppointments from "./components/DayAppointments";

interface AdminAppointmentsProps {}

const AdminAppointments = (props: AdminAppointmentsProps) => {

  return (
    <div className="flex flex-col flex-1 gap-8">
      <Header />
      <DayAppointments />
    </div>
  );
};

export default AdminAppointments;
