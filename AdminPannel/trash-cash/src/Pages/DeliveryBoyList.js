import React, { useEffect, useState } from "react";
import {
    Table,
    Typography,
    Input,
    Switch,
    Popconfirm,
    Button,
    message,
} from "antd";
import axios from "axios";

const { Search } = Input;

function DeliveryBoyList() {
    const [dataSource, setDataSource] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(false);

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 5,
    });

    useEffect(() => {
        fetchDeliveryBoys();
    }, []);

    // 🔹 Fetch delivery boys
    const fetchDeliveryBoys = async () => {
        try {
            setLoading(true);
            const res = await axios.get(
                "http://localhost:4000/api/deliveryboy/list"
            );
            setDataSource(res.data);
            setFilteredData(res.data);
        } catch (err) {
            console.error(err);
            message.error("Failed to load delivery boys");
        } finally {
            setLoading(false);
        }
    };

    // 🔹 Search
    const onSearch = (value) => {
        const v = value.toLowerCase();
        setFilteredData(
            dataSource.filter((boy) =>
                Object.values(boy).some((field) =>
                    String(field).toLowerCase().includes(v)
                )
            )
        );
    };

    // 🔹 Toggle status
    const toggleStatus = async (id, checked) => {
        try {
            await axios.patch(
                `http://localhost:4000/api/deliveryboy/${id}/status`,
                { active: checked }
            );
            message.success("Status updated");
            fetchDeliveryBoys();
        } catch (err) {
            message.error("Failed to update status");
        }
    };

    // 🔹 Delete delivery boy
    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `http://localhost:4000/api/deliveryboy/delete/${id}`
            );
            message.success("Delivery boy deleted");
            fetchDeliveryBoys();
        } catch (err) {
            console.error(err);
            message.error("Failed to delete delivery boy");
        }
    };

    // 🔹 Table columns
    const columns = [
        {
            title: "Name",
            dataIndex: "deliveryBoyName",
            width: 160,
        },
        {
            title: "Phone",
            dataIndex: "deliveryBoyPhone",
            width: 140,
        },
        {
            title: "Email",
            dataIndex: "email",
            width: 200,
        },
        {
            title: "Status",
            dataIndex: "active",
            width: 120,
            render: (active, record) => (
                <Switch
                    checked={active}
                    checkedChildren="Active"
                    unCheckedChildren="Inactive"
                    onChange={(checked) => toggleStatus(record.id, checked)}
                />
            ),
        },
        {
            title: "Action",
            width: 120,
            render: (_, record) => (
                <Popconfirm
                    title="Delete delivery boy?"
                    description="This action cannot be undone"
                    okText="Yes"
                    cancelText="No"
                    onConfirm={() => handleDelete(record._id)}
                >
                    <Button danger size="small">
                        Delete
                    </Button>
                </Popconfirm>
            ),
        },
    ];

    return (
        <div
            style={{
                marginLeft: "240px",
                marginTop: "10px",
                minHeight: "100vh",
                background: "#f5f6fa",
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
                <Typography.Title level={3} style={{ paddingTop: 90 }}>
                    Delivery Boys
                </Typography.Title>

                <Search
                    placeholder="Search delivery boy..."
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
                />
            </div>
        </div>
    );
}

export default DeliveryBoyList;
