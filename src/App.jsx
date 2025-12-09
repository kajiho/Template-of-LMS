import React, { useState, useEffect } from 'react';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import SearchBar from './components/SearchBar';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);

  // Load initial books (mock data)
  useEffect(() => {
    const initialBooks = [
      { id: 1, title: '1984', author: 'George Orwell', available: true },
      { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', available: true },
    ];
    setBooks(initialBooks);
    setFilteredBooks(initialBooks);
  }, []);

  const addBook = (newBook) => {
    setBooks([...books, { ...newBook, id: Date.now(), available: true }]);
    setFilteredBooks([...books, { ...newBook, id: Date.now(), available: true }]);
  };

  const borrowBook = (id) => {
    setBooks(books.map(book => book.id === id ? { ...book, available: false } : book));
    setFilteredBooks(filteredBooks.map(book => book.id === id ? { ...book, available: false } : book));
  };

  const returnBook = (id) => {
    setBooks(books.map(book => book.id === id ? { ...book, available: true } : book));
    setFilteredBooks(filteredBooks.map(book => book.id === id ? { ...book, available: true } : book));
  };

  const searchBooks = (query) => {
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredBooks(filtered);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Library Management System</h1>
      <SearchBar onSearch={searchBooks} />
      <AddBook onAdd={addBook} />
      <BookList books={filteredBooks} onBorrow={borrowBook} onReturn={returnBook} />
    </div>
  );
}

export default App;