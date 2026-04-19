namespace db.books;

entity Books {
    key ID: UUID;
    title: String(200); // CAPM auto-generates during CREATE of a new record
    author: String(200);
    price: Decimal(10,2);
    published_date: DateTime;
    digital_copy: Boolean;
}
