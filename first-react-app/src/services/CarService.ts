import type { Car } from "../types/Car";


const API_URL = 'http://127.0.0.1:5000/api/cars';

export async function getCars(): Promise<Car[]> {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch cars');
    return response.json();
}

export async function addCar(car: Car): Promise<Car> {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(car),
    });
    if (!response.ok) throw new Error('Failed to add car');
    return response.json();
}

export async function deleteAllCars(): Promise<void> {
    const response = await fetch(API_URL, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete cars');
}

export async function countCars(): Promise<number> {
    const response = await fetch(`${API_URL}/count`);
    if (!response.ok) throw new Error('Failed to count cars');
    return response.json();
}

export async function updateCar(car: Car): Promise<Car> { 
    const response = await fetch(`${API_URL}/${car.id}`, { 
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(car),
    });
    if (!response.ok) throw new Error('Failed to update car');
    return response.json();
}