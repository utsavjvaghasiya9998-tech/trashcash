import React, { useEffect, useState } from "react";
import { Table, Typography, Input, Select, notification, message, Popconfirm, Button } from "antd";
import axios from "axios";

const { Search } = Input;
const { Option } = Select;

function Orders() {
  return (
    <div
      style={{
        marginLeft: "240px",
        marginTop: "10px",
        background: "#f5f6fa",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
        }}
      >
        <Typography.Title level={3} style={{ marginBottom: 20, paddingTop: 90 }}>
          Orders Management
        </Typography.Title>

        <AllOrders />
      </div>
    </div>
  );
}

function AllOrders() {
  const [dataSource, setDataSource] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deliveryBoys, setDeliveryBoys] = useState([]);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
  });
  const handleDelete = async (userId) => {
    try {
      await axios.delete(`http://localhost:4000/api/orders/delete/${userId}`);
      message.success("User deleted successfully");
      // dataSource(); // refresh list
    } catch (error) {
      console.error("Delete error:", error);
      message.error("Failed to delete user");
    }
  };
  useEffect(() => {
    fetchOrders();
    fetchDeliveryBoys();

    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Fetch orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/orders/all");
      console.log("res",res);
      
      setDataSource(res.data);
      setFilteredData(res.data);
      console.log("data", res.data)
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch delivery boys
  const fetchDeliveryBoys = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/deliveryboy/list");
      setDeliveryBoys(res.data);
    } catch (err) {
      console.error("Error fetching delivery boys:", err);
    }
  };

  // 🔹 Search
  const onSearch = (value) => {
    const searchValue = value.toLowerCase();
    setFilteredData(
      dataSource.filter((order) =>
        Object.values(order).some((field) =>
          String(field).toLowerCase().includes(searchValue)
        )
      )
    );
  };

  // 🔹 Assign delivery boy
  const handleAssignDeliveryBoy = async (orderId, boyName) => {
    const boy = deliveryBoys.find((b) => b.deliveryBoyName === boyName);

    if (!boy) {
      return notification.error({ message: "Delivery boy not found" });
    }

    try {
      await axios.post("http://localhost:4000/api/orders/assign", {
        orderId,
        deliveryBoyId: boy._id,
      });

      notification.success({
        message: `Order assigned to ${boy.deliveryBoyName}`,
      });

      fetchOrders();
    } catch (err) {
      notification.error({ message: "Failed to assign delivery boy" });
    }
  };

  // 🔹 Update order status
  const handleStatusChange = async (value, id, email) => {
    try {
      await axios.patch(
        `http://localhost:4000/api/orders/${id}/status`,
        { newStatus: value, email }
      );

      notification.success({
        message: `Order updated to ${value}`,
      });

      fetchOrders();
    } catch (err) {
      notification.error({ message: "Failed to update status" });
    }
  };

  // 🔹 Table columns
  const columns = [
    { title: "Order ID", dataIndex: "orderId", width: 120 },
    { title: "Name", dataIndex: "name", width: 120 },
    { title: "Email", dataIndex: "email", width: 180 },
    { title: "Mobile", dataIndex: "mobileNumber", width: 120 },
    { title: "Location", dataIndex: "currentLocation", width: 200 },
    { title: "Weight", dataIndex: "weight", width: 80 },
    { title: "Date", dataIndex: "orderDate", width: 160 },
    { title: "Remarks", dataIndex: "remarks", width: 100 },
    {
      title: "Assign Delivery Boy",
      width: 180,
      render: (_, record) => (
        <Select
          placeholder="Select Boy"
          style={{ width: 150 }}
          onChange={(value) => handleAssignDeliveryBoy(record.id, value)}
        >
          {deliveryBoys.map((boy) => (
            <Option key={boy._id} value={boy.deliveryBoyName}>
              {boy.deliveryBoyName}
            </Option>
          ))}
        </Select>
      ),
    },

    {
      title: "Status",
      dataIndex: "status",
      width: 150,
      render: (status, record) => (
        <Select
          value={status}   // ✅ FIXED
          style={{ width: 140 }}
          onChange={(value) =>
            handleStatusChange(value, record.id, record.email)
          }
        >
          {[
            "Pending",
            "Order Confirmed",
            "Out for Pick-up",
            "Order Completed",
          ].map((opt) => (
            <Option key={opt} value={opt}>
              {opt}
            </Option>
          ))}
        </Select>
      ),
    }, {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>Action</span>,
      key: "action",
      render: (_, record) => (
        <Button danger type="primary" size="small" onClick={() => handleDelete(record.id)}>
          Delete
        </Button>
      ),
},
  ];

return (
  <div>
    <Search
      placeholder="Search orders..."
      allowClear
      enterButton
      onSearch={onSearch}
      style={{ marginBottom: 20, width: 300 }}
    />

    <Table
      columns={columns}
      dataSource={filteredData}
      loading={loading}
      rowKey="id"
      pagination={pagination}
      onChange={setPagination}
      scroll={{ x: "max-content", y: 400 }}
    />
  </div>
);
}

export default Orders;
