  import './App.css';
  import { Space } from "antd";
  import AppFooter from './Component/AppFooter';
  import AppHeader from './Component/AppHeader';
  import SideMenu from './Component/SideMenu';
import { Outlet } from 'react-router-dom';

  function App() {
    return (
        <div className="App">
          <AppHeader />
          <Space className="SideMenuAndPageContent">
            <SideMenu />
            <Outlet />
          </Space>
          <AppFooter />
        </div>
    );
  }

  export default App;
