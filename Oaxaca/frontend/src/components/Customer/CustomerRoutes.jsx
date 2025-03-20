import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerLayout from './CustomerLayout';
import TableEntryPage from './TableEntryPage';
import CustomerMenu from './CustomerMenu';
import OrderConfirmation from './OrderConfirmation';
import OrderHistory from './OrderHistory';
import CustomerTableView from './CustomerTableView';
import Checkout from './Checkout';

/**
 * Routes for the customer-facing pages
 */
const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<TableEntryPage />} />
        <Route path="/menu" element={<CustomerMenu />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/table" element={<CustomerTableView />} />
        <Route path="/checkout" element={<Checkout />} /> 
      </Route>
      <Route path="*" element={<Navigate to="/customer" replace />} />
    </Routes>
  );
};

export default CustomerRoutes; 