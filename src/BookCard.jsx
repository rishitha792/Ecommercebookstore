import React from 'react';
import './bookcard.css';

function BookCard({ book, onAdd }) {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} className='book-image' />
      <h3 className='book-title'>{book.title}</h3>
      <p className='book-author'>{book.author}</p>
      <p className='book-price'>${book.price}</p>
      <button className='button10' onClick={() => onAdd(book)}>Add to Cart</button>
    </div>
  );
}

export default BookCard;