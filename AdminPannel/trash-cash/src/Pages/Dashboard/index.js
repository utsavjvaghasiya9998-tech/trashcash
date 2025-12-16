import { Card, Space, Statistic, Typography, List } from "antd";
import {
  FileDoneOutlined,
  OrderedListOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  DollarCircleOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

function Dashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalTrashItems, setTotalTrashItems] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalPayouts, setTotalPayouts] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentPayouts, setRecentPayouts] = useState([]);
  const [totalPayoutAmount, setTotalPayoutAmount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("authToken");

        const usersData = await (await fetch("http://localhost:4000/api/auth/getemail", {
          headers: { Authorization: `Bearer ${token}` },
        })).json();
        setTotalUsers(usersData.length);

        const trashItemsData = await (await fetch("http://localhost:4000/api/trashitem/all", {
          headers: { Authorization: `Bearer ${token}` },
        })).json();
        setTotalTrashItems(trashItemsData.length);

        const ordersData = await (await fetch("http://localhost:4000/api/orders/all", {
          headers: { Authorization: `Bearer ${token}` },
        })).json();
        setTotalOrders(ordersData.length);
        setRecentOrders(ordersData.slice(-5));

        const payoutsData = await (await fetch("http://localhost:4000/api/payout/all", {
          headers: { Authorization: `Bearer ${token}` },
        })).json();
        setTotalPayouts(payoutsData.length);
        setRecentPayouts(payoutsData.slice(-5));

        const totalAmount = payoutsData.reduce((sum, p) => sum + p.amount, 0);
        setTotalPayoutAmount(totalAmount);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      }
    };

    fetchData();
  }, []);

  /* ================= PIE DATA ================= */
  const systemPieData = [
    { name: "Users", value: totalUsers },
    { name: "Orders", value: totalOrders },
    { name: "Trash Items", value: totalTrashItems },
    { name: "Payouts", value: totalPayouts },
  ];

  const payoutPieData = recentPayouts.map((p, i) => ({
    name: `Payout ${i + 1}`,
    value: p.amount,
  }));
  const renderLabel = ({ name, percent }) =>
  `${name}`;


  const COLORS = ["#4facfe", "#3cba92", "#f77062", "#a18cd1", "#f6d365"];

  return (
    <div
      className="Dashboard"
      style={{
        marginLeft: "240px",
        paddingTop: "90px",
        padding: "20px",
        background: "#eef2f7",
        minHeight: "100vh",
      }}
    >
      <Typography.Title level={3} style={{ color: "#0d1b2a", fontWeight: 700, paddingTop: 80 }}>
        Dashboard Overview
      </Typography.Title>

      {/* STATS CARDS */}
      <Space
        direction="horizontal"
        size="large"
        wrap
        align="center"
        style={{ marginTop: "25px", width: "100%", justifyContent: "center" }}
      >
        <DashboardCard bg="linear-gradient(135deg,#3cba92,#0ba360)" icon={<UserOutlined style={iconWhite} />} title="Total Users" value={totalUsers} />
        <DashboardCard bg="linear-gradient(135deg,#4facfe,#00f2fe)" icon={<ShoppingCartOutlined style={iconWhite} />} title="Total Orders" value={totalOrders} />
        <DashboardCard bg="linear-gradient(135deg,#f77062,#fe5196)" icon={<OrderedListOutlined style={iconWhite} />} title="Trash Items" value={totalTrashItems} />
        <DashboardCard bg="linear-gradient(135deg,#a18cd1,#fbc2eb)" icon={<FileDoneOutlined style={iconWhite} />} title="Total Payouts" value={totalPayouts} />
        <DashboardCard bg="linear-gradient(135deg,#f6d365,#fda085)" icon={<DollarCircleOutlined style={iconWhite} />} title="Total Payout (₹)" value={`₹${totalPayoutAmount}`} />
      </Space>

      {/* 🥧 PIE CHARTS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "45px", flexWrap: "wrap", justifyContent: "center" }}>

        {/* SYSTEM PIE */}
        <Card style={{ ...sectionCard, minWidth: "300px" }}>
          <Typography.Title level={4} style={recentTitle}>
            System Distribution
          </Typography.Title>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={systemPieData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                 label={renderLabel}  
              >
                {systemPieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* PAYOUT PIE */}
        <Card style={{ ...sectionCard, minWidth: "450px" }}>
          <Typography.Title level={4} style={recentTitle}>
            Recent Payouts Distribution
          </Typography.Title>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={payoutPieData}
                dataKey="value" 
                nameKey="name"
                outerRadius={120}
                 label={renderLabel}  
              >
                {payoutPieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* RECENT LISTS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "40px", flexWrap: "wrap" }}>
        <Card style={sectionCard}>
          <Typography.Title level={4} style={recentTitle}>Recent Orders</Typography.Title>
          <List
            dataSource={recentOrders}
            renderItem={(o) => (
              <List.Item style={listItem}>
                <Typography.Text strong>{o.orderId}</Typography.Text>
                <span style={{ opacity: 0.7 }}>{o.status}</span>
              </List.Item>
            )}
          />
        </Card>

        <Card style={sectionCard}>
          <Typography.Title level={4} style={recentTitle}>Recent Payouts</Typography.Title>
          <List
            dataSource={recentPayouts}
            renderItem={(p) => (
              <List.Item style={listItem}>
                <Typography.Text strong>₹{p.amount}</Typography.Text>
                <span style={{ opacity: 0.7 }}>{p.status}</span>
              </List.Item>
            )}
          />
        </Card>
      </div>
    </div>
  );
}

/* CARD COMPONENT */
function DashboardCard({ title, value, icon, bg }) {
  return (
    <Card
      style={{
        width: 250,
        height: 150,
        borderRadius: "18px",
        background: bg,
        color: "white",
        boxShadow: "0 10px 22px rgba(0,0,0,0.2)",
        border: "none",
      }}
      bodyStyle={{ padding: 20 }}
      hoverable
    >
      <Space size="large">
        {icon}
        <Statistic
          title={<span style={{ color: "white" }}>{title}</span>}
          value={value}
          valueStyle={{ color: "white", fontSize: "26px", fontWeight: "bold" }}
        />
      </Space>
    </Card>
  );
}

const iconWhite = { fontSize: 42, color: "white", opacity: 0.9 };

const sectionCard = {
  flex: 1,
  minWidth: "390px",
  borderRadius: "16px",
  padding: "25px",
  background: "#ffffff",
  boxShadow: "0 8px 22px rgba(0,0,0,0.1)",
};

const recentTitle = {
  marginBottom: "15px",
  color: "#0d1b2a",
  fontWeight: 700,
};

const listItem = {
  padding: "12px 0",
  display: "flex",
  justifyContent: "space-between",
  borderBottom: "1px solid #e5e5e5",
};

export default Dashboard;
