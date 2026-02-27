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
import { fetchAllOrders } from "../../actions/orderActions.js";
import { NotAdmin } from "../../components/Global/NotAdmin.jsx";
import { useNavigate } from "react-router";
import { CurrencyContext } from "../../context/CurrencyContext.jsx";
import { Loader } from "../../components/Global/Loader.jsx";

export const CancelledOrders = ({ toggleDrawer }) => {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLogin, user, authLoading } = useSelector((state) => state.user);
  const { allOrders, loading } = useSelector((state) => state.order);
  const { currencySymbol } = useContext(CurrencyContext);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    if (isLogin) {
      dispatch(fetchAllOrders());
    }
  }, [dispatch, isLogin]);

  const cancelledOrders = (allOrders || []).filter(
    (order) =>
      order.orderStatus?.toLowerCase() === "cancelled" ||
      order.deliveryStatus?.toLowerCase() === "cancelled"
  );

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

  const filteredOrders = cancelledOrders
    .filter((order) =>
      search
        ? order.items.some((item) =>
            item.productId.toLowerCase().includes(search.toLowerCase())
          ) ||
          `${order.userId.firstName} ${order.userId.lastName}`
            .toLowerCase()
            .includes(search.toLowerCase())
        : true
    )
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));

  const exportToExcel = async () => {
    if (!filteredOrders.length) {
      alert("No data to export!");
      return;
    }

    const XLSX = await import("xlsx");

    const data = filteredOrders.map((order) => ({
      "Order ID": order._id,
      Status: order.orderStatus,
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
    XLSX.utils.book_append_sheet(wb, ws, "Cancelled Orders");
    XLSX.writeFile(wb, "cancelled_orders.xlsx");
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <Loader />
      </div>
    );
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
              <p className="heading-font text-3xl font-semibold">
                Cancelled Orders
              </p>
            </div>

            <div className="px-12 pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Search by Product ID or User"
                variant="outlined"
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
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
                onClick={() => setSearch("")}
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
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((order) => (
                        <TableRow key={order._id} className="cursive-font">
                          <TableCell>{order._id}</TableCell>
                          <TableCell className="text-red-600 uppercase">
                            Cancelled
                          </TableCell>
                          <TableCell>{order.items.length}</TableCell>
                          <TableCell>
                            {currencySymbol}
                            {order.totalAmount}
                          </TableCell>
                          <TableCell>
                            {/* {new Date(order.placedAt).toLocaleDateString()} */}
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
                              onClick={() =>
                                navigate(
                                  `/admin/cancelled/edit-cancelled/${order._id}`
                                )
                              }
                            >
                              <MdEdit />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center">
                          No Cancelled Orders Found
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
