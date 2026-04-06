import { Dialog, DialogTitle, DialogContent, TextField, Button } from "@mui/material";
import { useState } from "react";
import { useStore } from "../../store/useStore";
import { v4 as uuidv4 } from "uuid";

export default function TransactionForm({ open, handleClose }) {
  const { addTransaction } = useStore();
  const [form, setForm] = useState({ date: "", amount: "", category: "", type: "expense" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    addTransaction({ ...form, id: uuidv4(), amount: Number(form.amount) });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Add Transaction</DialogTitle>
      <DialogContent>
        <TextField name="date" type="date" fullWidth onChange={handleChange} sx={{ my: 1 }} />
        <TextField name="amount" label="Amount" fullWidth onChange={handleChange} sx={{ my: 1 }} />
        <TextField name="category" label="Category" fullWidth onChange={handleChange} sx={{ my: 1 }} />
        <TextField name="type" label="Type" fullWidth onChange={handleChange} sx={{ my: 1 }} />
        <Button variant="contained" onClick={handleSubmit}>Add</Button>
      </DialogContent>
    </Dialog>
  );
}
