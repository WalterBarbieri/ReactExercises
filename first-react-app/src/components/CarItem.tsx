import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Car } from "../types/Car";

interface CarItemProps {
  car: Car;
  onUpdate: (car: Car) => void;
}

export default function CarItem({ car, onUpdate }: CarItemProps) {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<Car>({ ...car });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? parseFloat(value)
          : value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setEditing(false);
  };

  if (editing) {
    return (
      <li>
         <form onSubmit={handleSubmit} className="form-group">
          <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} />
          <input type="text" name="color" id="color" value={formData.color} onChange={handleChange} />
          <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} />
          <label>
            <input type="checkbox" name="available" id="available" checked={formData.available} onChange={handleChange} />
            Available
          </label>
          <button type="submit">Save</button>
          <button type="button" onClick={() =>setEditing(false)}>Cancel</button>
         </form>
         </li>
    );
  }


  return (
    <li>
      <h2>{car.name}</h2>
      <p>Color: {car.color}</p>
      <p>Price: ${car.price}</p>
      <p>Available: {car.available ? "Available" : "Not Available"}</p>
      <button onClick={() => setEditing(true)}>Edit</button>
    </li>
  );
}
