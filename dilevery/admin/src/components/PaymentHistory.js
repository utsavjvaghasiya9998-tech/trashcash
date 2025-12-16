import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
} from "@mui/material";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/payout/all")
      .then((res) => res.json())
      .then((data) => setPayments(data))
      .catch((error) =>
        console.error("Error fetching payment history:", error)
      );
  }, []);

  return (
    <TableContainer
      component={Paper}
      sx={{
        margin: "20px",
        padding: "20px",
        width: "94%",
        overflow: "visible", // ⬅ removes scrollbars
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Payment History
      </Typography>

      <Table sx={{ tableLayout: "auto", width: "100%" }}>
        <TableHead>
          <TableRow>
            <TableCell><b>ID</b></TableCell>
            <TableCell><b>UPI ID</b></TableCell>
            <TableCell><b>Amount (₹)</b></TableCell>
            <TableCell><b>Status</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {payments.length > 0 ? (
            payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell>{payment.id}</TableCell>
                <TableCell>{payment.upiId}</TableCell>
                <TableCell>₹{payment.amount}</TableCell>
                <TableCell>
                  <Chip
                    label={payment.status}
                    color={payment.status === "Completed" ? "success" : "warning"}
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No payment history found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PaymentHistory;
