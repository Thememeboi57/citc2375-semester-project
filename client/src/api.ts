import type { ProjectItem } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/films';

export async function loadItems(): Promise<ProjectItem[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to load items: ${response.status}`);
  }

  return response.json() as Promise<ProjectItem[]>;
}

export async function addItem(item: Omit<ProjectItem, 'id'>): Promise<ProjectItem> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error('Failed to add film');
  }

  return response.json() as Promise<ProjectItem>;
}

export async function updateItem(id: number, updates: Partial<ProjectItem>): Promise<ProjectItem> {
  const response = await fetch(`${API_URL}/${id}`, {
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
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete film');
  }
}