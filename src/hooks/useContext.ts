import { useContext } from 'react';
import { CartContextType } from '../types/Types';
import { CartContext } from './Contex';

export const useTContext = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
