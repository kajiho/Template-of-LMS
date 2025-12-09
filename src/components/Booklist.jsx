import React from 'react';
import BookCard from './BookCard';

function BookList({ books, onBorrow, onReturn }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {books.map(book => (
        <BookCard key={book.id} book={book} onBorrow={onBorrow} onReturn={onReturn} />
      ))}
    </div>
  );
}

export default BookList;