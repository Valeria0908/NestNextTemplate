import { Injectable } from '@nestjs/common';
import { Book } from './book.model';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Кобзар',
      author: 'Тарас Шевченко',
      year: 1840,
    },
    {
      id: 2,
      title: 'Лісова пісня',
      author: 'Леся Українка',
      year: 1911,
    },
  ];

  findAll(): Book[] {
    return this.books;
  }

  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.books.length + 1,
      ...createBookDto,
    };

    this.books.push(newBook);

    return newBook;
  }
}