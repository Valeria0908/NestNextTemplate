import type { Book } from '../types/book';

const API_URL = 'http://localhost:3001/books';

export async function getBooks(): Promise<Book[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Не вдалося отримати список книг');
  }

  return response.json();
}

export async function createBook(book: Omit<Book, 'id'>): Promise<Book> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error('Не вдалося додати книгу');
  }

  return response.json();
}