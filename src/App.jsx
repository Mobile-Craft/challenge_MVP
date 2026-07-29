import { useEffect, useRef } from 'react';
import { AppProvider, useApp } from './state/AppContext.jsx';
import { InstallProvider } from './state/InstallContext.jsx';
import InstallPrompt from './components/InstallPrompt.jsx';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import Drawer from './components/Drawer.jsx';
import DependentView from './components/DependentView.jsx';

import HomeScreen from './screens/HomeScreen.jsx';
import ProductsScreen from './screens/ProductsScreen.jsx';
import OfferScreen from './screens/OfferScreen.jsx';
import HubScreen from './screens/HubScreen.jsx';
import MemberScreen from './screens/MemberScreen.jsx';
import BudgetScreen from './screens/BudgetScreen.jsx';
import AddMemberScreen from './screens/AddMemberScreen.jsx';
import CashScreen from './screens/CashScreen.jsx';
import AlertsScreen from './screens/AlertsScreen.jsx';
import ActivityScreen from './screens/ActivityScreen.jsx';
import SpendScreen from './screens/SpendScreen.jsx';

const SCREENS = {
  app: HomeScreen,
  products: ProductsScreen,
  offer: OfferScreen,
  hub: HubScreen,
  member: MemberScreen,
  budget: BudgetScreen,
  addMember: AddMemberScreen,
  cash: CashScreen,
  alerts: AlertsScreen,
  activity: ActivityScreen,
  spend: SpendScreen,
};

function Phone() {
  const { v } = useApp();
  const Screen = SCREENS[v.screen] || HomeScreen;
  const contentRef = useRef(null);

  // Cada pantalla arranca desde arriba, como en una app nativa.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [v.screen]);

  return (
    <div className="phone">
      <Header />
      <main className="content" ref={contentRef}>
        <Screen />
      </main>
      <BottomNav />

      {v.isMinor && <DependentView variant="menor" />}
      {v.isAdult && <DependentView variant="mayor" />}
      {v.drawer && <Drawer />}
      {v.toast && <div className="toast" role="status">{v.toast}</div>}
      <InstallPrompt />
    </div>
  );
}

export default function App() {
  return (
    <InstallProvider>
      <AppProvider>
        <Phone />
      </AppProvider>
    </InstallProvider>
  );
}
