import React, { useEffect, useState } from "react";
import { Table, Typography, Input, Button, message, Card } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const { Search } = Input;

function TrashPrices() {
  return (
    <div
      style={{
        marginLeft: "240px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        background: "#f5f6fa",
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
        <Typography.Title
          level={3}
          style={{
            color: "#0d1b2a",
            fontWeight: 700,
            marginBottom: 20,
            textAlign: "center",
            paddingTop:90
          }}
        >
          Trash Items
        </Typography.Title>

        <AllTrash />
      </div>
    </div>
  );
}

function AllTrash() {
  const [dataSource, setDataSource] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 4,
  });

  const navigate = useNavigate();

  // ⭐ FIXED update handler
 const handleUpdate = (record) => {
  navigate(`/dashboard/UpdateTrash/${record.id}`, { state: { record } });
};

  const fetchTrashPrices = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/trashitem/all");

      setDataSource(res.data);
      setFilteredData(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrashPrices();
  }, []);

  const onSearch = (value) => {
    const searchText = value.trim().toLowerCase();

    if (!searchText) return setFilteredData(dataSource);

    const filtered = dataSource.filter((item) =>
      Object.values(item).some((field) =>
        field ? String(field).toLowerCase().includes(searchText) : false
      )
    );

    setFilteredData(filtered);
  };

  const handleAddTrash = () => navigate("/AddTrash");

  const handleDelete = async (record) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/trashitem/delete/${record.id}`
      );

      message.success("Trash deleted successfully!");
      fetchTrashPrices();
    } catch (error) {
      console.error(error);
      message.error("Failed to delete trash.");
    }
  };

  const columns = [
    { title: "ID", dataIndex: "id", width: 60 },
    {
      title: "Image",
      dataIndex: "image",
      width: 80,
      render: (image) =>
        image ? (
          <img
            src={image}
            alt="Trash"
            style={{
              width: 50,
              height: 50,
              borderRadius: 6,
              objectFit: "cover",
            }}
          />
        ) : (
          "No Image"
        ),
    },
    { title: "Name", dataIndex: "name", width: 150 },
    { title: "Price", dataIndex: "price", width: 100 },
    {
      title: "Action",
      width: 180,
      render: (_, record) => (
        <>
          <Button type="primary" onClick={() => handleUpdate(record)}>
            Update
          </Button>
          <Button
            danger
            onClick={() => handleDelete(record)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <Card style={{ borderRadius: 12, padding: 15 }}>
      <Search
        placeholder="Search trash"
        allowClear
        enterButton="Search"
        size="large"
        onSearch={onSearch}
        style={{ marginBottom: 20, maxWidth: 350 }}
      />

      <Button
        type="primary"
        onClick={handleAddTrash}
        style={{ marginBottom: 20, marginLeft: 10 , marginTop: 5 ,}}
      >
        Add Trash
      </Button>

      <Table
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        rowKey="id"
        scroll={{ x: "max-content", y: 400 }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: filteredData.length,
          onChange: (page, size) =>
            setPagination({ current: page, pageSize: size }),
        }}
        className="trash-scrollbar"
        style={{
          borderRadius: "10px",
          overflow: "hidden",
          background: "#fff",
        }}
      />

      {/* SCROLLBAR + HOVER STYLES */}
      <style>{`
        .ant-table-thead > tr > th {
          background: #e8edf3 !important;
          color: #0d1b2a !important;
          font-weight: 600 !important;
        }

        .ant-table-tbody > tr:hover > td {
          background: rgba(79,131,255,0.08) !important;
          transition: 0.25s ease;
        }

        .trash-scrollbar::-webkit-scrollbar { height: 8px; width: 8px; }
        .trash-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        .trash-scrollbar::-webkit-scrollbar-thumb { background: #bdbdbd; border-radius: 10px; }
        .trash-scrollbar::-webkit-scrollbar-thumb:hover { background: #8d8d8d; }
      `}</style>
    </Card>
  );
}

export default TrashPrices;
