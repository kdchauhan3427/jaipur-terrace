import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { OperationsLayout } from './components/OperationsLayout';
import { RestaurantWebsiteScreen } from './screens/RestaurantWebsiteScreen';
import { StaffAdminLoginScreen } from './screens/StaffAdminLoginScreen';
import { StaffScheduleScreen } from './screens/StaffScheduleScreen';
import { InventoryTrackerScreen } from './screens/InventoryTrackerScreen';
import { MenuManagementScreen } from './screens/MenuManagementScreen';
import { TableManagementScreen } from './screens/TableManagementScreen';
import { TestimonialModulesScreen } from './screens/TestimonialModulesScreen';
import { GoogleReviewsScreen } from './screens/GoogleReviewsScreen';
import { WebsiteSettingsScreen } from './screens/WebsiteSettingsScreen';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  if (route === 'website') {
    return <RestaurantWebsiteScreen />;
  }

  if (route === 'login') {
    return <StaffAdminLoginScreen />;
  }

  return (
    <OperationsLayout>
      {route === 'staff-schedule' && <StaffScheduleScreen />}
      {route === 'inventory' && <InventoryTrackerScreen />}
      {route === 'menu-management' && <MenuManagementScreen />}
      {route === 'table-management' && <TableManagementScreen />}
      {route === 'testimonials' && <TestimonialModulesScreen />}
      {route === 'google-reviews' && <GoogleReviewsScreen />}
      {route === 'website-settings' && <WebsiteSettingsScreen />}
    </OperationsLayout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
