import React, { useContext } from 'react';
import styles from './ProductCard.module.css';
import { Link } from 'react-router-dom';
import { CartContext2 } from '../../../../context/CartContext2';
import { LanguageContext } from '../../../../context/LanguageContext';

const ProductCard = ({ product }) => {
  const { id, name, price, image, category, rating } = product;

  const {addCart}=useContext(CartContext2)

  return (
    <div className={styles.card}>
     <Link to={`/product/${id}`}>
     <div className={styles.imageContainer}>
        <img src={image} alt={name} className={styles.image} />
        <div className={styles.overlay}>
          <button className={styles.quickView}>Quick View</button>
        </div>
      </div>
     </Link>
      <div className={styles.content}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{name}</h3>
        <div className={styles.rating}>
          {[...Array(5)].map((_, index) => (
            <span key={index} className={index < rating ? styles.star : styles.starEmpty}>
              ★
            </span>
          ))}
          <span className={styles.ratingText}>({rating})</span>
        </div>
        <div className={styles.priceContainer}>
          <span className={styles.price}>${price}</span>
          <button onClick={()=>addCart(product)} className={styles.addToCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard; 