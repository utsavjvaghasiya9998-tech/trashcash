import { useEffect, useState } from "react";
import { Table, Button, message, Typography, Card, Tag } from "antd";

const { Title } = Typography;

const Reviews = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch Payout Requests
  useEffect(() => {
    fetch("http://localhost:4000/api/payout/all")
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch((error) => console.error("Error fetching payout requests:", error));
  }, []);

  // Approve Payout
  const approvePayout = async (requestId) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:4000/api/payout/process?requestId=${requestId}`,
        { method: "POST" }
      );


      if (!res.ok) throw new Error("Failed to approve payout");

      const data = await res.json();
      message.success("Payout Approved: " + data.status);

      setRequests((prev) =>
        prev.map((req) =>
          req.id === requestId ? { ...req, status: "Completed" } : req
        )
      );
    } catch (err) {
      console.error(err);
      message.error("Payout approval failed.");
    }
    setLoading(false);
  };

  // Table Columns
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      width: 80,
    },
    {
      title: "User UPI",
      dataIndex: "upiId",
    },
    {
      title: "Amount (₹)",
      dataIndex: "amount",
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: "Remarks",
      dataIndex: "remarks",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) =>
        status === "Pending" ? (
          <Tag color="red">Pending</Tag>
        ) : (
          <Tag color="green">Completed</Tag>
        ),
    },
    {
      title: "Action",
      render: (_, record) =>
        record.status === "Pending" ? (
          <Button
            type="primary"
            loading={loading}
            onClick={() => approvePayout(record.id)}
          >
            Approve
          </Button>
        ) : (
          <Tag color="green">Done</Tag>
        ),
    },
  ];

  return (
    <div
      style={{
        marginLeft: "240px",
        padding: 10,
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        width: "85%",
        // background: "#f5f6fa",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "1100px",
          marginTop: 90,
          padding: "25px",
          borderRadius: "14px",
          background: "#fff",
          boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        <Title
          level={3}
          style={{
            textAlign: "center",
            fontWeight: 700,
            color: "#0d1b2a",
            marginBottom: 25,
          }}
        >
          Pending Payout Requests
        </Title>

        <Table
          columns={columns}
          dataSource={requests}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          className="custom-scrollbar"
          style={{ borderRadius: 10, overflow: "hidden" }}
        />

        {/* Custom Scroll & Hover Styling */}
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

          .custom-scrollbar::-webkit-scrollbar {
            height: 8px;
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #bdbdbd;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #8d8d8d;
          }
        `}</style>
      </Card>
    </div>
  );
};

export default Reviews;
