# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



------------------------------------------------------------------------------------------------------------------------------------
## Finance Dashboard UI – Documentation
Overview

This project is a Finance Dashboard UI built as part of an assignment for a Frontend Developer Intern role.

The dashboard helps users:

1.Track financial summary
2.View and manage transactions
3.Analyze spending patterns
4.Get useful insights


Tech Stack
Frontend: React (Vite)
UI Library: Material UI (MUI)
Charts: Recharts
State Management: Zustand
Routing: React Router
Data: Mock Data (Static)


Project Structure
src/
├── components/
│   ├── layout/        → Navbar, Sidebar, Layout
│   ├── dashboard/     → Charts & Summary
│   ├── transactions/  → Table & Form
│   ├── common/        → Footer
├── pages/             → Dashboard, Transactions, Insights
├── store/             → Zustand state
├── utils/             → Helpers (currency format)
├── data/              → Mock data
├── theme/             → MUI theme



Application Flow
App loads → Dashboard page
User navigates via Sidebar
Zustand manages:
Transactions
Role (Admin/Viewer)
Dark mode
Charts update dynamically based on data
Admin can add transactions via form



Features & Functionalities
1. Dashboard Overview

*Summary Cards:

Total Income
Total Expense
Balance

*Charts:

Balance Trend (Line Chart)
Spending Breakdown (Pie Chart)

*Fully responsive layout

2. Transactions Section

*Data Table with:

Date
Amount
Category
Type

*Features:

 Search by category
 Filter (Income / Expense)
 Colored chips for type

*Admin Features:

Add Transaction (Popup Form)

*Empty state handling

3. Role-Based UI (Frontend Only)
Role	Permissions
Viewer	View only
Admin	Add transactions

*Role switch using dropdown in Navbar

4. Insights Section

*Displays:

Highest spending category
Total income & expenses
Net savings

*Insight example:

"You saved ₹XXXX this period"

5. UI/UX Enhancements

✔ Fully responsive (mobile + desktop)
✔ Clean dashboard layout
✔ Hover animations
✔ Professional spacing & typography
✔ Icons for better visualization

 6. Dark Mode

✔ Toggle available in Navbar
✔ Changes full theme dynamically

7. State Management (Zustand)

Handles:

Transactions data
Role switching
Dark mode toggle
8. Currency Formatting

✔ Uses Indian format
Example: ₹1,00,000

9. Empty State Handling

✔ Shows messages like:

"No transactions available"
"No expense data"
Responsiveness

✔ Mobile-friendly layout
✔ Sidebar becomes drawer on small screens
✔ Charts and cards adjust dynamically

----------------------------
##Future Improvements     
API integration          
Authentication system
Data persistence
Export to CSV
Advanced filters