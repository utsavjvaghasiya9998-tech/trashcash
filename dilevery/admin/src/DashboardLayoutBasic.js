import React from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';

import NAVIGATION from './navigation';
import demoTheme from './theme';

// Pages
import Dashboard from './components/Dashboard';
import Orders from './components/Orders';
import DeliveryBoyPayout from './components/DeliveryBoyPayout';
import PaymentHistory from './components/PaymentHistory';

import DeliveryBoyLogin from './Pages/DeliveryBoyLogin';
import DeliveryBoyRegister from './components/DeliveryBoyRegister';

// Protector
import ProtectedRoute from "./Pages/ProtectedRoute";
import ResetPassword from './components/ResetPassword';
import VerifyOtp from './components/VerifyOtp';
import ForgotPassword from './components/ForgotPassword';

function DashboardLayoutBasic(props) {
  const { window } = props;

  return (
    <Router>
      <AppProvider
        navigation={NAVIGATION}
        theme={demoTheme}
        window={window}
        branding={{
          logo: "",
          title: <span style={{ color: "lightgreen", fontSize: "26px" }}>Trash-Cash</span>,
        }}
      >

        <Routes>

          {/* PUBLIC ROUTES — NO LAYOUT */}
          <Route path="/deliveryboy/register" element={<DeliveryBoyRegister />} />
          <Route path="/login" element={<DeliveryBoyLogin />} />
          <Route path="/deliveryboy/forgot-password" element={<ForgotPassword />} />
          <Route path="/deliveryboy/verify-otp" element={<VerifyOtp />} />
          <Route path="/deliveryboy/reset-password" element={<ResetPassword />} />

          {/* DEFAULT: Redirect "/" to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* PROTECTED ROUTES — WITH SIDEBAR/HEADER */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Orders />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/deliveryboypayout"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DeliveryBoyPayout />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/paymenthistory"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <PaymentHistory />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

        </Routes>

      </AppProvider>
    </Router>
  );
}

DashboardLayoutBasic.propTypes = {
  window: PropTypes.func,
};

export default DashboardLayoutBasic;
