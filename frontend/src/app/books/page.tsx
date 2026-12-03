'use client';

import { useEffect, useState } from 'react';
import BookCard from '../../components/BookCard';
import { getBooks, createBook } from '../../services/books-api';
import { Book } from '../../types/book';

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  const [error, setError] = useState('');

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(() => setError('Не вдалося завантажити книги'));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    try {
      const newBook = await createBook({
        title,
        author,
        year: Number(year),
      });

      setBooks((currentBooks) => [...currentBooks, newBook]);

      setTitle('');
      setAuthor('');
      setYear('');
    } catch {
      setError('Не вдалося додати книгу');
    }
  }

  return (
    <main>
      <h1>Бібліотека книг</h1>

      <h2>Список книг</h2>

      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}

      <h2>Додати книгу</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Назва книги"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Автор"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Рік видання"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <button type="submit">Додати книгу</button>
      </form>

      {error && <p>{error}</p>}
    </main>
  );
}