import type { ProjectItem } from './types';

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

export async function loadItems() {
    const response = await fetch(`${API_URL}/api/films`);

    if (!response.ok) {
        throw new Error("Failed to load films.");
    }

    return await response.json();
}

export async function addFilm(film: Omit<ProjectItem, "id">): Promise<ProjectItem> {
    const response = await fetch(`${API_URL}/api/films`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(film)
    });

    if (!response.ok) {
        throw new Error("Failed to add film.");
    }

    return await response.json();
}

export async function updateItem(id: number, updates: Partial<ProjectItem>): Promise<ProjectItem> {
  const response = await fetch(`${API_URL}/api/films/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

    if (!response.ok) {
    throw new Error('Failed to update film');
  }

    return response.json() as Promise<ProjectItem>;
}

export async function deleteItem(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/films/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete film');
  }
}