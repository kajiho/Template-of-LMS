import React from 'react';

function BookCard({ book, onBorrow, onReturn }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-semibold">{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Status: {book.available ? 'Available' : 'Borrowed'}</p>
      {book.available ? (
        <button className="bg-blue-500 text-white px-4 py-2 mt-2" onClick={() => onBorrow(book.id)}>Borrow</button>
      ) : (
        <button className="bg-green-500 text-white px-4 py-2 mt-2" onClick={() => onReturn(book.id)}>Return</button>
      )}
    </div>
  );
}

export default BookCard;