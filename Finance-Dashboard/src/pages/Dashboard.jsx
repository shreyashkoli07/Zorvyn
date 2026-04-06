import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceChart from "../components/dashboard/BalanceChart";
import CategoryChart from "../components/dashboard/CategoryChart";

export default function Dashboard() {
  return (
    <Box sx={{ width: "100%" }}>

      {/* Summary */}
      <SummaryCards />

      {/* Charts */}


      {/*Main Chart */}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 5, mt: 5 }}>
        <Card sx={{ height: 420 }}>
          <CardContent sx={{ height: "100%" }}>
            <Typography variant="h6" gutterBottom>
              Balance Trend
            </Typography>

            <Box sx={{ height: "90%" }}>
              <BalanceChart />
            </Box>
          </CardContent>
        </Card>


        {/*Side Chart */}

        <Card sx={{ height: 420 }}>
          <CardContent sx={{ height: "100%" }}>
            <Typography variant="h6" gutterBottom>
              Spending Breakdown
            </Typography>

            <Box sx={{ height: "90%" }}>
              <CategoryChart />
            </Box>
          </CardContent>
        </Card>
      </Box>


    </Box>
  );
}