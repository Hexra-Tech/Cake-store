import React from "react";
import type { CartItem } from "@/contexts/CartContext";

type CartSummaryProps = {
  cart: CartItem[];
  cartTotal: number;
};

export const CartSummary: React.FC<CartSummaryProps> = ({ cart, cartTotal }) => (
  <div className="mt-5">
    <h3 className="sr-only">Order Summary</h3>

    {cart.length === 0 ? (
      <p className="py-5 text-center text-sm text-[#71666a]">Your cart is empty.</p>
    ) : (
      <>
        <ul className="max-h-80 space-y-4 overflow-y-auto pr-1">
          {cart.map((item) => {
            const price = item.type === "product" ? item.product.price : item.customCake.totalPrice;
            const name = item.type === "product" ? item.product.name : `${item.customCake.flavor} Cake`;
            return (
              <li key={item.type === "product" ? item.product._id : item.customCake.id} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={item.type === "product" ? item.product.image || "/placeholder.png" : "/custom.png"}
                    alt={name}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-medium text-[#30272a]">{name}</span>
                    <span className="mt-1 block text-xs text-[#71666a]">
                      {item.quantity} × {item.type === "custom" ? `${item.customCake.size}, ${item.customCake.layers} layers` : "Bakery favorite"}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold text-[#30272a]">
                  GHS {(item.quantity * price).toFixed(2)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-[#eee3e6] pt-4 font-semibold">
          <span className="text-sm text-[#71666a]">Subtotal</span>
          <span className="text-lg text-[#18181b]">GHS {cartTotal.toFixed(2)}</span>
        </div>
      </>
    )}
  </div>
);

export default CartSummary;
