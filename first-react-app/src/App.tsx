import { useEffect, useState } from 'react';
import './App.css'
import type { Car } from './types/Car';
import { addCar, deleteAllCars, getCars, updateCar } from './services/CarService';
import CarForm from './components/CarForm';
import CarList from './components/CarList';

export default function App() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    const data = await getCars();
    setCars(data);
  }

  async function handleAddCar(car: Car) { 
    const newCar = await addCar(car);
    setCars(prev => [...prev, newCar]);
  }

  async function handleUpdateCar(car: Car) { 
    const updatedCar = await updateCar(car);
    setCars(prev => prev.map(c => c.id === updatedCar.id ? updatedCar : c));
  }

  async function handleDeleteAllCars() { 
    await deleteAllCars();
    setCars([]);
  }

  return (
    <div>
      <h1>Car Manager</h1>
      <CarForm onAdd={handleAddCar} />
      
      <div>        
        <CarList cars={cars} onUpdate={handleUpdateCar} />
      </div>

      <button
        onClick={handleDeleteAllCars}
        className='nukeButton'
      >
        Nuke All Cars
      </button>
      
    </div>
  );
}

