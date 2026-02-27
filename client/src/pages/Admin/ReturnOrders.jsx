import React, { useState, useEffect, useContext } from "react";
import { HiBars3BottomLeft } from "react-icons/hi2";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Button,
  InputLabel,
  FormControl,
} from "@mui/material";
import { MdEdit } from "react-icons/md";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { useSelector, useDispatch } from "react-redux";
import { fetchReturnOrders } from "../../actions/orderActions.js";
import { NotAdmin } from "../../components/Global/NotAdmin.jsx";
import { useNavigate } from "react-router";
import { CurrencyContext } from "../../context/CurrencyContext.jsx";
import { Loader } from "../../components/Global/Loader.jsx";

export const ReturnOrders = ({ toggleDrawer }) => {
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLogin, user, authLoading } = useSelector((state) => state.user);
  const { returnRequests, loading } = useSelector((state) => state.order);
  //Currency Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    if (isLogin) {
      dispatch(fetchReturnOrders()); // Fetch return orders for the admin
    }
  }, [dispatch, isLogin]);

  //console.log(returnRequests);

  useEffect(() => {
    if (!authLoading) {
      setAuthChecked(true);
    }
  }, [authLoading]);

  if (!authChecked || authLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  // Safely check if returnRequests is defined
  const filteredReturns = (returnRequests || [])
    .filter((order) => {
      const matchesStatus = statusFilter
        ? order.returnStatus.toLowerCase() === statusFilter.toLowerCase()
        : true;
      const matchesSearch = search
        ? order.items.some((item) =>
            item.productId.toLowerCase().includes(search.toLowerCase())
          ) ||
          `${order.userId.firstName} ${order.userId.lastName}`
            .toLowerCase()
            .includes(search.toLowerCase())
        : true;

      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));

  const exportToExcel = async () => {
    if (!filteredReturns.length) {
      alert("No data to export!");
      return;
    }

    const XLSX = await import("xlsx");

    const data = filteredReturns.map((order) => ({
      "Order ID": order._id,
      Status: order.returnStatus,
      Items: order.items.length,
      "Total Amount": `${currencySymbol}${order.totalAmount}`,
      "Placed On": new Date(order.placedAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Return Orders");
    XLSX.writeFile(wb, "return_orders.xlsx");
  };

  if (loading) {
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Loader />
    </div>;
  }

  if (!isLogin && user?.isAdmin) {
    return <UnAuthorized />;
  }

  return (
    <div
      id="drawer-container"
      className="min-h-screen relative z-0 md:pt-40 pt-24 bg-gray-100"
    >
      {isLogin ? (
        user.isAdmin ? (
          <>
            <button onClick={toggleDrawer(true)} className="pl-1 pt-3 fixed">
              <HiBars3BottomLeft size={35} />
            </button>
            <div className="text-center pt-6">
              <p className="heading-font text-3xl font-semibold">Returns</p>
            </div>

            <div className="px-12 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search Filter */}
              <TextField
                label="Search by Product ID or User"
                variant="outlined"
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* Status Filter */}
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Approved">Approved</MenuItem>
                  <MenuItem value="Rejected">Rejected</MenuItem>
                </Select>
              </FormControl>

              {/* Reset Filters */}
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#EAE3D4",
                  color: "#232222",
                  fontFamily: "heading-font",
                  fontWeight: "500",
                  textTransform: "capitalize",
                  "&:hover": {
                    backgroundColor: "#b87253",
                    color: "white",
                  },
                  transition: "background-color 0.3s ease, color 0.3s ease",
                  fontSize: "1.25rem",
                }}
                onClick={() => {
                  setSearch("");
                  setStatusFilter("");
                }}
              >
                Reset Filters
              </Button>
            </div>

            <div className="px-12 pt-6">
              <TableContainer
                component={Paper}
                style={{ maxHeight: 500 }}
                className="border"
              >
                <Table stickyHeader>
                  <TableHead className="heading-font">
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Items</TableCell>
                      <TableCell>Total Amount</TableCell>
                      <TableCell>Placed On</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {!loading && filteredReturns.length > 0 ? (
                      filteredReturns.map((order) => (
                        <TableRow key={order._id} className="cursive-font">
                          <TableCell>{order._id}</TableCell>
                          <TableCell>
                            <span
                              className={`uppercase ${
                                order.returnStatus === "pending"
                                  ? "text-yellow-600"
                                  : order.returnStatus === "approved"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {order.returnStatus}
                            </span>
                          </TableCell>
                          <TableCell>{order.items.length}</TableCell>
                          <TableCell>
                            {currencySymbol}
                            {order.totalAmount}
                          </TableCell>
                          <TableCell>
                            {new Date(order.placedAt).toLocaleString("en-IN", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            })}
                          </TableCell>
                          <TableCell>
                            <IconButton
                              aria-label="edit"
                              onClick={() => {
                                navigate(
                                  `/admin/return/edit-return/${order._id}`
                                );
                              }}
                            >
                              <MdEdit />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} align="center">
                          {loading ? "Loading Returns..." : "No Returns Found"}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
            <div className="flex justify-center mb-4">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded-lg mt-6 mb-4"
                onClick={exportToExcel}
              >
                Export to Excel
              </button>
            </div>
          </>
        ) : (
          <NotAdmin />
        )
      ) : (
        <UnAuthorized />
      )}
    </div>
  );
};
