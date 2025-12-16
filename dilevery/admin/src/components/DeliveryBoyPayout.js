import { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";

const DeliveryBoyPayout = () => {
  const user = JSON.parse(localStorage.getItem("user")); // logged-in user

  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const validateUpi = (upi) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(upi);

  const requestPayout = async () => {
    if (!validateUpi(upiId)) {
      return setSnackbar({
        open: true,
        message: "Invalid UPI ID format",
        severity: "error",
      });
    }

    if (!amount || Number(amount) <= 0) {
      return setSnackbar({
        open: true,
        message: "Enter a valid amount",
        severity: "error",
      });
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:4000/api/payout/create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user?._id,
            upiId,
            amount: Number(amount),
            remarks,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setSnackbar({
        open: true,
        message: "Payout request submitted",
        severity: "success",
      });

      setUpiId("");
      setAmount("");
      setRemarks("");
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.message || "Failed to submit payout",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={4}
        style={{ padding: 24, marginTop: 40, borderRadius: 14 }}
      >
        <Typography variant="h5" gutterBottom>
          Payout Request
        </Typography>

        <TextField
          label="UPI ID"
          fullWidth
          margin="normal"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />

        <TextField
          label="Amount (₹)"
          type="number"
          fullWidth
          margin="normal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <TextField
          label="Remarks (Optional)"
          fullWidth
          margin="normal"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <Button
          fullWidth
          variant="contained"
          onClick={requestPayout}
          disabled={loading}
          style={{ marginTop: 16 }}
        >
          {loading ? "Submitting..." : "Submit Payout Request"}
        </Button>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default DeliveryBoyPayout;
