import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useStore } from "../store/useStore";

import TransactionTable from "../components/transactions/TransactionTable";
import TransactionForm from "../components/transactions/TransactionForm";

export default function Transactions() {
  const { role } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <Box>
      {/*Title */}
      <Typography variant="h5" sx={{ mb: 2 }}>
        Transactions
      </Typography>

      {/*Add Button */}
      {role === "admin" && (
        <Button
          variant="contained"
          sx={{ mb: 2 }}
          onClick={() => setOpen(true)}
        >
          + Add Transaction
        </Button>
      )}


      <TransactionTable />

      {/* Form */}
      <TransactionForm
        open={open}
        handleClose={() => setOpen(false)}
      />
    </Box>
  );
}