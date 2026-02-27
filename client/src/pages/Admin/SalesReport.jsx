import React, { useEffect, useState, useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllOrders } from "../../actions/orderActions";
import { MaterialReactTable } from "material-react-table";
import { Loader } from "../../components/Global/Loader";
import { CurrencyContext } from "../../context/CurrencyContext";
//import * as XLSX from "xlsx";

const SalesReport = () => {
  const dispatch = useDispatch();
  const { allOrders, loading } = useSelector((state) => state.order);
  const { currencySymbol } = useContext(CurrencyContext);

  const [filter, setFilter] = useState("monthly");
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  // Memoized filtered orders to avoid redundant calculations
  const filteredOrders = useMemo(() => {
    if (!allOrders?.length) return [];

    return allOrders.filter(({ createdAt }) => {
      const orderDate = new Date(createdAt);
      const orderYear = orderDate.getFullYear();
      const orderMonth = orderDate.getMonth();

      if (orderYear !== selectedYear) return false;

      if (filter === "monthly") return orderMonth === new Date().getMonth();
      if (filter === "q4") return orderMonth >= 0 && orderMonth <= 2;
      if (filter === "q1") return orderMonth >= 3 && orderMonth <= 5;
      if (filter === "q2") return orderMonth >= 6 && orderMonth <= 8;
      if (filter === "q3") return orderMonth >= 9 && orderMonth <= 11;
      if (filter === "yearly") return true;

      return false;
    });
  }, [allOrders, filter, selectedYear]);

  // Date formatting function
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const summaryData = useMemo(() => {
    let totalPaid = 0,
      totalCompleted = 0,
      totalRefunded = 0,
      totalCancelled = 0,
      totalCost = 0,
      totalCompletedCost = 0,
      totalRefundedCost = 0,
      totalCancelledCost = 0;

    filteredOrders.forEach((order) => {
      const amount = Number(order.totalAmountAfterDelivery) || 0;
      totalPaid += amount;

      // Calculate cost of products in the order
      const productCost =
        order.items?.reduce(
          (sum, item) =>
            sum + (Number(item?.price) * Number(item?.quantity) || 0),
          0
        ) || 0;

      totalCost += productCost;

      // Categorizing order data
      if (order.orderStatus === "delivered") {
        totalCompleted += amount;
        totalCompletedCost += productCost;
      }
      if (order.orderStatus === "returned") {
        totalRefunded += amount;
        totalRefundedCost += productCost;
      }
      if (order.orderStatus === "cancelled") {
        totalCancelled += amount;
        totalCancelledCost += productCost;
      }
    });

    // Profit calculations
    const profitLoss = totalPaid - totalCost;
    const totalCompletedProfit = totalCompleted - totalCompletedCost;
    const totalRefundedProfit = totalRefunded - totalRefundedCost;
    const totalCancelledProfit = totalCancelled - totalCancelledCost;

    return {
      totalPaid: `${currencySymbol}${totalPaid.toFixed(2)}`,
      totalCost: `${currencySymbol}${totalCost.toFixed(2)}`,
      profitLoss: `${currencySymbol}${profitLoss.toFixed(2)}`,
      totalCompleted: `${currencySymbol}${totalCompleted.toFixed(2)}`,
      totalCompletedCost: `${currencySymbol}${totalCompletedCost.toFixed(2)}`,
      totalCompletedProfit: `${currencySymbol}${totalCompletedProfit.toFixed(
        2
      )}`,
      totalRefunded: `${currencySymbol}${totalRefunded.toFixed(2)}`,
      totalRefundedCost: `${currencySymbol}${totalRefundedCost.toFixed(2)}`,
      totalRefundedProfit: `${currencySymbol}${totalRefundedProfit.toFixed(2)}`,
      totalCancelled: `${currencySymbol}${totalCancelled.toFixed(2)}`,
      totalCancelledCost: `${currencySymbol}${totalCancelledCost.toFixed(2)}`,
      totalCancelledProfit: `${currencySymbol}${totalCancelledProfit.toFixed(
        2
      )}`,
    };
  }, [filteredOrders, currencySymbol]);

  // Table Columns
  const columns = useMemo(
    () => [
      { accessorKey: "serial", header: "Sl.No." },
      { accessorKey: "date", header: "Date of Purchase" },
      { accessorKey: "customer", header: "Customer Name" },
      { accessorKey: "orderStatus", header: "Order Status" },
      { accessorKey: "transactionId", header: "Transaction ID" },
      { accessorKey: "totalPaid", header: `Net Cash Paid (${currencySymbol})` },
      {
        accessorKey: "productCost",
        header: `Cost of Product (${currencySymbol})`,
      },
      {
        accessorKey: "profitOrLoss",
        header: `Profit/Loss (${currencySymbol})`,
      },
    ],
    [currencySymbol]
  );

  // Memoized table data to avoid re-computation
  const tableData = useMemo(() => {
    return filteredOrders.map((order, index) => {
      // Ensure items exist before mapping
      const items = order.items || [];

      // Sum totalAmountAfterDelivery from all items
      const totalPaid = Number(order.totalAmountAfterDelivery) || 0;

      // Calculate product cost (sum of price * quantity for all items)
      const productCost = items.reduce(
        (sum, item) =>
          sum + (Number(item?.price) * Number(item?.quantity) || 0),
        0
      );

      // Calculate profit or loss
      const profitOrLoss = totalPaid - productCost;

      return {
        serial: index + 1,
        date: formatDate(order.createdAt),
        customer:
          `${order?.userId?.firstName || ""} ${
            order?.userId?.lastName || ""
          }`.trim() || "N/A",
        orderStatus: order.orderStatus,
        transactionId: order.paymentId || "N/A",
        totalPaid: `${currencySymbol}${totalPaid.toFixed(2)}`, // Ensure proper formatting
        productCost: `${currencySymbol}${productCost.toFixed(2)}`,
        profitOrLoss: `${currencySymbol}${profitOrLoss.toFixed(2)}`,
      };
    });
  }, [filteredOrders, currencySymbol]);

  // Function to Export Table Data to Excel
  // Function to Export Table Data to Excel
const exportToExcel = async () => {
  const { utils, writeFile } = await import("xlsx");

  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  // Define period labels
  const periodLabels = {
    monthly: "Monthly Report",
    quarterly: "Quarterly Report",
    yearly: "Yearly Report",
    "q1": "First Quarter Report (Apr - Jun)",
    "q2": "Second Quarter Report (Jul - Sep)",
    "q3": "Third Quarter Report (Oct - Dec)",
    "q4": "Fourth Quarter Report (Jan - Mar)",
  };

  // Get the selected period label
  const selectedPeriod = periodLabels[filter] || "Report";

  // Define custom headers
  const customHeaders = [
    "Sl.No.",
    "Date of Purchase",
    "Customer Name",
    "Order Status",
    "Transaction ID",
    `Net Cash Paid (${currencySymbol})`,
    `Cost of Product (${currencySymbol})`,
    `Profit/Loss (${currencySymbol})`,
  ];

  // Convert table data into an array with headers
  const tableArray = [
    customHeaders, // Add headers as the first row
    ...tableData.map((order) => Object.values(order)), // Convert order objects to array format
  ];

  // Convert main sales report data into a worksheet
  const worksheet = utils.aoa_to_sheet([
    [`Sales Report - ${selectedPeriod}`], // Add selected period at the top
    [`Year: ${selectedYear || currentYear}`], // Add selected year
    [], // Empty row for spacing
    ...tableArray, // Add table data
  ]);

  // Find the number of rows already in the sheet
  const salesReportRowCount = tableData.length + 4; // +4 for headers & spacing

  // Define headers for the summary table
  const summaryHeaders = [
    { label: "", value: "" },
    { label: "Net Cash Paid by Customer", value: summaryData.totalPaid },
    { label: "Cost of the Product", value: summaryData.totalCost },
    { label: "Profit/(Loss) of Product", value: summaryData.profitLoss },
  ];

  // Define summary data rows
  const summaryRows = [
    ["Total Net Cash Paid by Customers", summaryData.totalPaid, summaryData.totalCost, summaryData.profitLoss],
    ["Total Completed Sales Value", summaryData.totalCompleted, summaryData.totalCompletedCost, summaryData.totalCompletedProfit],
    ["Total Refunded Sales Value", summaryData.totalRefunded, summaryData.totalRefundedCost, summaryData.totalRefundedProfit],
    ["Total Cancelled Sales Value", summaryData.totalCancelled, summaryData.totalCancelledCost, summaryData.totalCancelledProfit],
  ];

  // Append an empty row for spacing
  utils.sheet_add_aoa(worksheet, [[]], { origin: salesReportRowCount });

  // Append the summary table header
  utils.sheet_add_aoa(worksheet, [summaryHeaders.map((h) => h.label)], { origin: salesReportRowCount + 1 });

  // Append the summary table data
  utils.sheet_add_aoa(worksheet, summaryRows, { origin: salesReportRowCount + 2 });

  // Create a new workbook and add the worksheet
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Sales Report");

  // Generate file name with period & year
  const fileName = `Sales_Report_${selectedPeriod}_${selectedYear || currentYear}.xlsx`;

  // Trigger file download
  writeFile(workbook, fileName);
};
  

  return (
    <div className="min-h-screen pt-24 md:pt-36 pb-20 bg-[#f9f7f5]">
      <div className="text-center pt-6">
        <p className="heading-font text-3xl font-bold text-gray-800 mb-4">Sales Report</p>
      </div>
      <div className="mb-4 text-center">
        <label className="cursive-font mr-2 font-semibold">Filter by:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="cursive-font border p-2 rounded"
        >
          <option value="monthly">Monthly</option>
          <option value="q1">First Quarter (Apr-Jun)</option>
          <option value="q2">Second Quarter (Jul-Sep)</option>
          <option value="q3">Third Quarter (Oct-Dec)</option>
          <option value="q4">Fourth Quarter (Jan-Mar)</option>
          <option value="yearly">Yearly</option>
        </select>

        <label className="cursive-font ml-4 mr-2 font-semibold">Year:</label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="cursive-font border p-2 rounded"
        >
          {Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="flex items-center justify-center mt-36">
          <Loader />
        </div>
      ) : (
        <div className="md:px-12 px-5 pt-2">
          <MaterialReactTable
            columns={columns}
            data={tableData}
            muiTableContainerProps={{ sx: { height: "60vh" } }}
            muiTableHeadCellProps={{
              sx: {
                fontSize: "1.25rem",
                backgroundColor: "#b87253",
                color: "#f9f7f5",
                fontWeight: "bold",
                fontFamily: "cursive-font",
              },
            }}
          />
        </div>
      )}
      <div className="pt-8 mx-4 overflow-x-auto">
        <table className="cursive-font w-full mb-6 border-collapse border border-gray-400">
          <thead>
            <tr className="bg-gray-300">
              <th className="border border-gray-400 p-2"></th>
              <th className="border border-gray-400 p-2">
                Net Cash Paid by Customer
              </th>
              <th className="border border-gray-400 p-2">
                Cost of the Product
              </th>
              <th className="border border-gray-400 p-2">
                Profit/(Loss) of Product
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-400 p-2 font-bold">
                Total Net Cash Paid by Customers
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalPaid}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCost}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.profitLoss}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2 font-bold">
                Total Completed Sales Value
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCompleted}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCompletedCost}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCompletedProfit}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2 font-bold">
                Total Refunded Sales Value
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalRefunded}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalRefundedCost}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalRefundedProfit}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2 font-bold">
                Total Cancelled Sales Value
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCancelled}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCancelledCost}
              </td>
              <td className="border border-gray-400 p-2">
                {summaryData.totalCancelledProfit}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Export to Excel Button */}
      <div className="flex justify-center mb-4 pt-4 gap-8">
        <button
          onClick={exportToExcel}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
        >
          Export to Excel
        </button>
        <a
          href="/admin/dashboard"
          className="px-4 py-2 bg-[#ebddbf] text-[#232222] font-semibold border-2 border-[#b87253] border-opacity-35 shadow-md rounded hover:bg-[#b87253] hover:text-white text-center transition"
        >
          Back to Dashboard
        </a>
      </div>
    </div>
  );
};

export default SalesReport;
