import React, { useEffect, useState } from "react";
import { Table, Typography, Input, Card, Button, Popconfirm, message } from "antd";
import axios from "axios";

const { Search } = Input;

function Users() {
  return (
    <div
      className="Users"
      style={{
        width: "90%",
        marginLeft: "290px",
        paddingTop: "10px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div style={{ width: "100%", maxWidth: "900px" }}>
        <Typography.Title
          level={3}
          style={{
            color: "#0d1b2a",
            fontWeight: 700,
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          Users List
        </Typography.Title>

        <AllUser />
      </div>
    </div>
  );
}

function AllUser() {
  const [dataSource, setDataSource] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 6,
  });
  const handleDelete = async (userId) => {
    try {
      await axios.delete(`http://localhost:4000/api/auth/delete/${userId}`);
      message.success("User deleted successfully");
      fetchUsers(); // refresh list
    } catch (error) {
      console.error("Delete error:", error);
      message.error("Failed to delete user");
    }
  };

  // Fetch users from backend
  const fetchUsers = async () => {
    const REST_API_BASE_URL = "http://localhost:4000/api/auth/getemail";

    try {
      setLoading(true);

      const response = await axios.get(REST_API_BASE_URL);

      // Add auto ID
      const withId = response.data.map((user, index) => ({
        id: index + 1,
        ...user,
      }));

      setDataSource(withId);
      setFilteredData(withId);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search filter
  const onSearch = (value) => {
    const searchValue = value.toLowerCase();
    const filtered = dataSource.filter((user) =>
      Object.values(user).some((field) =>
        String(field).toLowerCase().includes(searchValue)
      )
    );
    setFilteredData(filtered);
  };

  // Table Columns
  const columns = [
    {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>ID</span>,
      dataIndex: "id",
      key: "id",
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>Name</span>,
      dataIndex: "name",
      key: "name",
      render: (text) => <span style={{ color: "#333" }}>{text || "—"}</span>,
    },
    {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>Phone</span>,
      dataIndex: "phone",
      key: "phone",
      render: (text) => <span style={{ color: "#333" }}>{text || "—"}</span>,
    },
    {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>Email</span>,
      dataIndex: "email",
      key: "email",
      render: (text) => <span style={{ color: "#333" }}>{text}</span>,
    },
    {
      title: <span style={{ fontWeight: 700, color: "#0d1b2a" }}>Action</span>,
      key: "action",
      render: (_, record) => (
        <Popconfirm
          title="Delete this user?"
          description="This action cannot be undone"
          okText="Yes"
          cancelText="No"
          onConfirm={() => handleDelete(record._id)}
        >
          <Button danger type="primary" size="small">
            Delete
          </Button>
        </Popconfirm>
      ),
    },

  ];

  return (
    <Card
      style={{
        borderRadius: "16px",
        background: "#ffffff",
        padding: "15px",
        margin: "55px 30px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        border: "1px solid rgba(13,27,42,0.15)",
      }}
    >
      <Search
        placeholder="Search users..."
        allowClear
        enterButton="Search"
        size="large"
        onSearch={onSearch}
        style={{
          marginBottom: 20,
          width: "100%",
          maxWidth: "350px",
        }}
      />

      <Table
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        rowKey="id"
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: filteredData.length,
          onChange: (page, pageSize) => setPagination({ current: page, pageSize }),
        }}
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          background: "white",
        }}
      />

      <style>{`
        .ant-table-thead > tr > th {
          background: #e8edf3 !important;
          font-weight: 600 !important;
          color: #0d1b2a !important;
        }
        .ant-table-tbody > tr:hover > td {
          background: rgba(79, 131, 255, 0.08) !important;
          transition: 0.25s ease;
        }
      `}</style>
    </Card>
  );
}

export default Users;
