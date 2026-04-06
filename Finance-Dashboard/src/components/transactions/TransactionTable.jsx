import { useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Chip,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";

import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/helpers";

export default function TransactionTable() {
  const { transactions, role, setTransactions } = useStore();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  //EDIT dialog state
  const [openEditConfirm, setOpenEditConfirm] = useState(false);
  const [pendingRow, setPendingRow] = useState(null);
  const [oldRow, setOldRow] = useState(null);
  const [resolveRef, setResolveRef] = useState(null);

  //DELETE dialog state
  const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  //Filter logic
  const filteredData = transactions.filter((t) => {
    const matchSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "" || filter === "all" ? true : t.type === filter;

    return matchSearch && matchFilter;
  });

  //Open delete dialog
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setOpenDeleteConfirm(true);
  };

  //Confirm delete
  const confirmDelete = () => {
    const updated = transactions.filter((t) => t.id !== deleteId);
    setTransactions(updated);

    setOpenDeleteConfirm(false);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setOpenDeleteConfirm(false);
    setDeleteId(null);
  };

  //EDIT logic (with confirm dialog)
  const processRowUpdate = (newRow, oldRow) => {
    return new Promise((resolve, reject) => {
      setPendingRow(newRow);
      setOldRow(oldRow);
      setResolveRef(() => ({ resolve, reject }));
      setOpenEditConfirm(true);
    });
  };

  const handleConfirmEdit = () => {
    const updated = transactions.map((t) =>
      t.id === pendingRow.id ? pendingRow : t
    );

    setTransactions(updated);

    resolveRef?.resolve(pendingRow);
    cleanupEdit();
  };

  const handleCancelEdit = () => {
    resolveRef?.reject(oldRow);
    cleanupEdit();
  };

  const cleanupEdit = () => {
    setOpenEditConfirm(false);
    setPendingRow(null);
    setOldRow(null);
    setResolveRef(null);
  };

  //Columns
  const columns = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      editable: role === "admin"
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      editable: role === "admin",
      renderCell: (params) => formatCurrency(params.value)
    },
    {
      field: "category",
      headerName: "Category",
      flex: 1,
      editable: role === "admin"
    },
    {
      field: "type",
      headerName: "Type",
      flex: 1,
      editable: role === "admin",
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === "income" ? "success" : "error"}
          size="small"
        />
      )
    }
  ];

  // Actions column (admin only)
  if (role === "admin") {
    columns.push({
      field: "actions",
      headerName: "Actions",
      flex: 1,
      sortable: false,
      renderCell: (params) => (
        <IconButton
          color="error"
          onClick={() => handleDeleteClick(params.row.id)}
        >
          <DeleteIcon />
        </IconButton>
      )
    });
  }

  if (!transactions.length) {
    return <Typography>No transactions available</Typography>;
  }

  return (
    <Box>
      {/* Search + Filter */}
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <TextField
          label="Search Category"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          label="Filter"
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ width: 150 }}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="income">Income</MenuItem>
          <MenuItem value="expense">Expense</MenuItem>
        </TextField>
      </Box>

      {/* Table */}
      <Box sx={{ height: 450, width: "100%" }}>
        <DataGrid
          rows={filteredData}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5, 10]}
          disableSelectionOnClick
          processRowUpdate={processRowUpdate}
          experimentalFeatures={{ newEditingApi: true }}
          sx={{
            borderRadius: 2,
            "& .MuiDataGrid-columnHeaders": {
              bgcolor: "background.paper"
            }
          }}
        />
      </Box>

      {/*EDIT CONFIRM DIALOG */}
      <Dialog open={openEditConfirm} onClose={handleCancelEdit}>
        <DialogTitle>Confirm Update</DialogTitle>
        <DialogContent>
          Are you sure you want to save these changes?
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelEdit}>Cancel</Button>
          <Button onClick={handleConfirmEdit} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRM DIALOG */}
      <Dialog open={openDeleteConfirm} onClose={cancelDelete}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this transaction?
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelDelete}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}