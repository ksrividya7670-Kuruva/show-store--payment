# React Shoe Store - Context API & Payment Feature

This project builds upon an online shoe store by introducing state management with React Context API and adding a mock payment flow.

## Key Features

1. **Context API for State**: The `CartContext.jsx` file securely handles the state of the user's shopping cart, including adding items, calculating the total price, and clearing the cart.
2. **Proceed to Payment Flow**: Users can add shoes to their cart and click "Proceed to Payment", redirecting them using `react-router-dom`.
3. **Dynamic Payment Page**: The payment page utilizes the Context API to display a live summary of the user's cart while offering a form to input credit card details.
4. **Seamless Navigation**: Includes a "Back to Shopping" button to return to the main store.

## How to Run

1. `npm install`
2. `npm run dev`

Navigate the store, add some premium shoes to your cart, and test the checkout flow!
