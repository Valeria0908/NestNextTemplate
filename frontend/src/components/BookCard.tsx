import { Book } from '../types/book';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>Автор: {book.author}</p>
      <p>Рік видання: {book.year}</p>
    </div>
  );
}