import CountBadge from "../../components/CountBadge";
import Header from "./components/Header";
import { useEffect, useState } from "react";
import { STATUS } from "@/lib/constants";
import DetailModal from "./components/modals/DetailModal";
import AddModal from "./components/modals/AddModal";
import { useLocation } from "react-router";
import PetItem from "./components/PetItem";

interface UserPetsProps {}

export const UserPets = (props: UserPetsProps) => {
  const MOCK_PETS = [
    {
      id: "1",
      petName: "Bella",
      breed: "Golden Retriever",
      birthDate: new Date(2025, 9, 11),
      gender: "female",
      size: "large",
      weight: 8,
    },
    {
      id: "2",
      petName: "Macha",
      breed: "Pomerian",
      birthDate: new Date(2023, 10, 3),
      gender: "male",
      size: "large",
      weight: 8,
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

  const [selectedPet, setSelectedPet] = useState<
    (typeof MOCK_PETS)[number] | null
  >(null);

  const handlePetClick = (pet: (typeof MOCK_PETS)[number]) => {
    setSelectedPet(pet);
    setIsDetailModalOpen(true);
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
        />
        <AddModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
      </div>
    </div>
  );
};

export default UserPets;
