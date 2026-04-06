import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/helpers";

export default function SummaryCards() {
  const { transactions } = useStore();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const cards = [
    {
      label: "Income",
      value: income,
      icon: <TrendingUpIcon />,
      color: "success.main",
      bg: "rgba(76, 175, 80, 0.15)"
    },
    {
      label: "Expense",
      value: expense,
      icon: <TrendingDownIcon />,
      color: "error.main",
      bg: "rgba(244, 67, 54, 0.15)"
    },
    {
      label: "Balance",
      value: income - expense,
      icon: <AccountBalanceWalletIcon />,
      color: "primary.main",
      bg: "rgba(79, 70, 229, 0.15)"
    }
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((c) => (
        <Grid item xs={12} sm={6} md={4} key={c.label}>
          <Card
            sx={{
              borderRadius: 3,
              p: 2,
              transition: "0.3s",
              boxShadow: 2,
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6
              }
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2
              }}
            >
              {/*Icon Box */}
              <Box
                sx={{
                  bgcolor: c.bg,
                  color: c.color,
                  p: 1.5,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {c.icon}
              </Box>

              {/*Text */}
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {c.label}
                </Typography>
                <Typography variant="h5" fontWeight={600}>
                  {formatCurrency(c.value)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}