import CountBadge from "../../components/CountBadge";
import Header from "./components/Header";
import { useState } from "react";
import DetailModal from "./components/modals/DetailModal";
import AddModal from "./components/modals/AddModal";
import PetItem from "./components/PetItem";

interface AdminPetsProps {}

export const AdminPets = (props: AdminPetsProps) => {
  const MOCK_PETS = [
    {
      id: "1",
      petName: "Bella",
      breed: "Golden Retriever",
      birthDate: new Date(2025, 9, 11),
      gender: "female",
      size: "large",
      weight: 8,

      owner: { fullName: "Arash Moosavui", phone: "+989968974" },
    },
    {
      id: "2",
      petName: "Macha",
      breed: "Pomerian",
      birthDate: new Date(2023, 10, 3),
      gender: "male",
      size: "large",
      weight: 8,

      owner: { fullName: "Susan Roshan", phone: "+989175501211" },
    },
  ];

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"viewing" | "editing">("viewing");

  const [selectedPet, setSelectedPet] = useState<
    (typeof MOCK_PETS)[number] | null
  >(null);

  const handlePetClick = (customer: (typeof MOCK_PETS)[number]) => {
    setSelectedPet(customer);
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
    setSelectedPet(null);
    setModalMode("viewing");
  };

  return (
    <div className="flex flex-col flex-1 mt-6 gap-5">
      <Header onAddPet={() => setIsAddModalOpen(true)} />

      <div className="flex flex-col gap-3 mx-5">
        <CountBadge className="self-end" count={MOCK_PETS.length} />
        {MOCK_PETS.map((pet) => (
          <PetItem key={pet.id} pet={pet} onClick={() => handlePetClick(pet)} />
        ))}

        <DetailModal
          pet={selectedPet}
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

export default AdminPets;
