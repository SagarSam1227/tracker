import EquipmentCard from "../EquipmentCard";

export default function EquipmentBox() {
  return (
    <div className="grid grid-cols-4 gap-4 w-5/6 mx-auto mt-40 mb-20">
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
      <EquipmentCard />
    </div>
  );
}
