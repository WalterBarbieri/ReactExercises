import { useState } from "react";
import type { Car } from "../types/Car";
import CarItem from "./CarItem";

interface CarListProps {
  cars: Car[];
  onUpdate: (car: Car) => void;
}

export default function CarList({ cars, onUpdate }: CarListProps) {
  const [filterAvailable, setFilterAvailable] = useState<"all" | "true" | "false">("all");

  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const filteredCars = cars.filter(car => {
    if (filterAvailable === "all") return true;
    return filterAvailable === "true" ? car.available : !car.available;
  });

  const sortedCars = [...filteredCars].sort((a, b) => 
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  )

  if (cars.length === 0) return <p>No cars available.</p>;

  return (
    <div>
      <h2>Number of Cars: {sortedCars.length}</h2>
      <div style={{ marginBottom: "1rem" }}>
        <label>Filter by availability: </label>
        <select onChange={e => setFilterAvailable(e.target.value as "all" | "true" | "false")}>
          <option value="all">All</option>
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>

        <label style={{ marginLeft: "1rem" }}>Sort by price: </label>
        <select onChange={e => setSortOrder(e.target.value as "asc" | "desc")}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <ul>
        {sortedCars.map((car) => (
          <CarItem key={car.id ?? car.name} car={car} onUpdate={onUpdate} />
        ))}
      </ul>
    </div>
  );
}
