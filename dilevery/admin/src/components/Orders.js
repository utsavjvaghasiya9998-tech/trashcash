import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Orders() {
  return (
    <div className="Orders" style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Orders for Pick-up
      </Typography>
      <AllOrders />
    </div>
  );
}

function AllOrders() {
  const navigate = useNavigate();

  const [dataSource, setDataSource] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const statusOptions = ["Out for Pick-up", "Order Completed"];

  // 🔑 Delivery boy token
  const token = localStorage.getItem("deliveryBoyToken");

  // FETCH ASSIGNED ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:4000/api/deliveryboy/my-orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log("response",response);
      
      const formatted = response.data.map((item) => ({
        id: item.orderId._id,
        orderId: item.orderId._id,
        name: item.orderId.name,
        email: item.orderId.email,
        mobileNumber: item.orderId.mobileNumber,

        // ✅ FIXED LOCATION
        currentLocation: item.orderId.currentLocation || item.orderId.address || "N/A",

        weight: item.orderId.weight,

        // ✅ FIXED DATE
        orderDate: item.orderId.orderDate
          ? new Date(item.orderId.orderDate).toLocaleString("en-IN")
          : "N/A",

        remarks: item.orderId.remarks,
        status: item.orderId.status,
      }));


      setDataSource(formatted);
      setFilteredData(formatted);
    } catch (error) {
      console.error("Error fetching delivery orders:", error);
      setSnackbar({
        open: true,
        message: "Failed to fetch orders.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // UPDATE STATUS
  const handleStatusChange = async (value, id) => {
    try {
      const currentOrder = dataSource.find((o) => o.id === id);

      await axios.patch(
        `http://localhost:4000/api/orders/${id}/status`,
        {
          newStatus: value,
          email: currentOrder ? currentOrder.email : "",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const updatedData = dataSource.map((order) =>
        order.id === id ? { ...order, status: value } : order
      );

      setDataSource(updatedData);
      setFilteredData(updatedData);

      setSnackbar({
        open: true,
        message: `Order status updated to ${value}`,
        severity: "success",
      });

      // 🚀 AUTO REDIRECT TO PAYOUT PAGE
      if (value === "Order Completed") {
        setTimeout(() => {
          // navigate("/deliveryboypayout");
          // OR pass order id if needed:
          navigate("/deliveryboypayout", { state: { orderId: id } });
        }, 500);
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      setSnackbar({
        open: true,
        message: "Failed to update order status.",
        severity: "error",
      });
    }
  };

  return (
    <div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {[
                "No.",
                "Order ID",
                "Name",
                "Email",
                "Mobile",
                "Location",
                "Weight",
                "Date",
                "Remarks",
                "Status",
              ].map((header) => (
                <TableCell key={header}>{header}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((order, index) => (
              <TableRow key={order.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{order.orderId}</TableCell>
                <TableCell>{order.name}</TableCell>
                <TableCell>{order.email}</TableCell>
                <TableCell>{order.mobileNumber}</TableCell>
                <TableCell>{order.currentLocation}</TableCell>
                <TableCell>{order.weight}</TableCell>
                <TableCell>{order.orderDate}</TableCell>
                <TableCell>{order.remarks}</TableCell>
                <TableCell>
                  <Select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(e.target.value, order.id)
                    }
                    size="small"
                  >
                    {statusOptions.map((statusOption) => (
                      <MenuItem key={statusOption} value={statusOption}>
                        {statusOption}
                      </MenuItem>
                    ))}
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default Orders;
