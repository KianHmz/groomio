import CountBadge from "../../components/CountBadge";
import Header from "./components/Header";
import { useState } from "react";
import DetailModal from "./components/modals/DetailModal";
import AddModal from "./components/modals/AddModal";
import CustomerItem from "./components/CustomerItem";

interface AdminCustomersProps {}

export const AdminCustomers = (props: AdminCustomersProps) => {
  const MOCK_CUSTOMERS = [
    {
      id: 1,
      fullName: "Shoombool Saeedi",
      phone: "+989178859678",

      pet: [
        {
          id: 1,
          petName: "Macha",
          breed: "Pomerian",
          birthDate: new Date(2023, 10, 3),
          gender: "male",
          size: "large",
          weight: 8,
        },
        {
          id: 2,
          petName: "Sag",
          breed: "Shitzo",
          birthDate: new Date(2023, 10, 3),
          gender: "female",
          size: "medium",
          weight: 2,
        },
      ],
    },
    {
      id: 2,
      fullName: "Qombol Qasemi",
      phone: "+989361213020",

      pet: [
        {
          id: 1,
          petName: "Goozoo",
          breed: "Persian",
          birthDate: new Date(2023, 10, 3),
          gender: "male",
          size: "large",
          weight: 8,
        },
        {
          id: 2,
          petName: "Talaaa",
          breed: "British",
          birthDate: new Date(2023, 10, 3),
          gender: "male",
          size: "medium",
          weight: 5,
        },
      ],
    },
  ];

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"viewing" | "editing">("viewing");

  const [selectedCustomer, setSelectedCustomer] = useState<
    (typeof MOCK_CUSTOMERS)[number] | null
  >(null);

  const handleCustomerClick = (customer: (typeof MOCK_CUSTOMERS)[number]) => {
    setSelectedCustomer(customer);
    setModalMode("viewing");
    setIsDetailModalOpen(true);
  };

  const handleEdit = () => setModalMode("editing");

  const handleCancel = () => setModalMode("viewing");

  const handleUpdate = () => {
    // TODO: call update mutation here
    setModalMode("viewing");
  };

  const handleDelete = () => {
    // TODO: call delete mutation here
    setIsDetailModalOpen(false);
    setSelectedCustomer(null);
    setModalMode("viewing");
  };

  return (
    <div className="flex flex-col flex-1 mt-6 gap-5">
      <Header onAddCustomer={() => setIsAddModalOpen(true)} />

      <div className="flex flex-col gap-3 mx-5">
        <CountBadge className="self-end" count={MOCK_CUSTOMERS.length} />
        {MOCK_CUSTOMERS.map((customer) => (
          <CustomerItem
            key={customer.id}
            customer={customer}
            onClick={() => handleCustomerClick(customer)}
          />
        ))}

         <DetailModal
          customer={selectedCustomer}
          open={isDetailModalOpen}
          onOpenChange={setIsDetailModalOpen}
          mode={modalMode}
          onEdit={handleEdit}
          onCancel={handleCancel}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
        <AddModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
      </div>
    </div>
  );
};

export default AdminCustomers;
