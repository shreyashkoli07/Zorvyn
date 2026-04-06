import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CategoryIcon from "@mui/icons-material/Category";

import { useStore } from "../store/useStore";
import { formatCurrency } from "../utils/helpers";

export default function Insights() {
  const { transactions } = useStore();

  //Empty state
  if (!transactions.length) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h6" color="text.secondary">
          No financial data available. 
        </Typography>
      </Box>
    );
  }

  // 🔹 Category-wise expense
  const categoryMap = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  const highestAmount = categoryMap[highestCategory] || 0;

  //Totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const savings = totalIncome - totalExpense;

  const savingsStatus =
    savings > 0 ? "Good job! You're saving money 💰" : "Warning! Expenses are higher ⚠️";

  return (
    <Grid container spacing={3}>
      
      {/*Highest Spending */}
      <Grid item xs={12} sm={6} md={4}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            transition: "0.3s",
            "&:hover": { transform: "translateY(-5px)" }
          }}
        >
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <CategoryIcon color="error" />
              <Typography color="text.secondary">
                Highest Spending
              </Typography>
            </Box>

            <Typography variant="h6" mt={1}>
              {highestCategory}
            </Typography>

            <Typography color="error" fontWeight={600}>
              {formatCurrency(highestAmount)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/*Income */}
      <Grid item xs={12} sm={6} md={4}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            "&:hover": { transform: "translateY(-5px)" }
          }}
        >
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <TrendingUpIcon color="success" />
              <Typography color="text.secondary">
                Total Income
              </Typography>
            </Box>

            <Typography variant="h6" color="success.main" mt={1}>
              {formatCurrency(totalIncome)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/*Expense */}
      <Grid item xs={12} sm={6} md={4}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            "&:hover": { transform: "translateY(-5px)" }
          }}
        >
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <TrendingDownIcon color="error" />
              <Typography color="text.secondary">
                Total Expense
              </Typography>
            </Box>

            <Typography variant="h6" color="error.main" mt={1}>
              {formatCurrency(totalExpense)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/*Savings Card (Highlight) */}
      <Grid item xs={12}>
        <Card
          sx={{
            borderRadius: 3,
            p: 2,
            background:
              savings > 0
                ? "linear-gradient(135deg, #16a34a, #22c55e)"
                : "linear-gradient(135deg, #dc2626, #ef4444)",
            color: "#fff",
            boxShadow: 4
          }}
        >
          <CardContent>
            <Typography variant="h6">
              Net Savings Insight
            </Typography>

            <Typography variant="h5" fontWeight={600} mt={1}>
              {formatCurrency(savings)}
            </Typography>

            <Typography mt={1}>
              {savingsStatus}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}