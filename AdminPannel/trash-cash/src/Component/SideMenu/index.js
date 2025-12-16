import { Menu } from "antd";
import {
  AppstoreOutlined,
  DollarOutlined,
  FileDoneOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  CarOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

function SideMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="SideMenu"
      style={{
        width: "240px",
        height: "100vh",
        position: "fixed",
        top: 60,
        left: 0,
        zIndex: 100,
        overflowY: "auto",
        animation: "fadeSlide 0.5s ease",
      }}
    >
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}  // ✅ ACTIVE MENU
        onClick={(item) => navigate(item.key)}
        style={{
          height: "100%",
          borderRight: "none",
          paddingTop: "10px",
        }}
        items={[
          { label: "Dashboard", icon: <AppstoreOutlined />, key: "/dashboard" },
          { label: "Users", icon: <UserOutlined />, key: "/dashboard/users" },
          { label: "Delivery Boys", icon: <CarOutlined />, key: "/dashboard/deliveryboys" },
          { label: "Orders", icon: <ShoppingCartOutlined />, key: "/dashboard/orders" },
          { label: "Trash Items", icon: <DollarOutlined />, key: "/dashboard/trashprices" },
          { label: "Payments", icon: <FileDoneOutlined />, key: "/dashboard/reviews" },
        ]}
      />

      <style>
        {`
          @keyframes fadeSlide {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }

          .ant-menu-item {
            margin: 6px 12px !important;
            padding: 12px !important;
            border-radius: 8px !important;
            transition: all 0.3s ease !important;
          }

          .ant-menu-item:hover {
            transform: translateX(6px);
            background: rgba(0,0,0,0.08) !important;
          }

          .ant-menu-item:hover .ant-menu-item-icon {
            transform: scale(1.15);
            transition: 0.25s ease;
          }

          .ant-menu-item-selected {
            background: rgba(0,0,0,0.15) !important;
            font-weight: 600 !important;
          }

          .ant-menu-item-selected .ant-menu-item-icon {
            transform: scale(1.18);
          }
        `}
      </style>
    </div>
  );
}

export default SideMenu;
