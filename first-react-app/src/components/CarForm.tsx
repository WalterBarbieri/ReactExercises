import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Car } from "../types/Car";

interface CarFormProps {
  onAdd: (car: Car) => void;
}

export default function CarForm({ onAdd }: CarFormProps) {
  const [formData, setFormData] = useState<Car>({
    name: "",
    color: "",
    price: 0,
    available: false,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      name: "",
      color: "",
      price: 0,
      available: false,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="color">Color</label>
        <input
          type="text"
          name="color"
          id="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          name="price"
          id="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
      <label> Available
      </label>
        <input
          type="checkbox"
          name="available"
          id="available"
          checked={formData.available}
          onChange={handleChange}
        />
        </div>
      <button type="submit" className="addMarginBottom">Add Car</button>
    </form>
  );
}
