using { db.books as my_books} from '../db/booksdatamodel';

service BooksService {
    entity BooksSet as projection on my_books.Books;
}