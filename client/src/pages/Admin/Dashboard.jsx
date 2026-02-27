import React, { useEffect, useState } from "react";
import { HiBars3BottomLeft } from "react-icons/hi2";
import {
  MdTrendingUp,
  MdShoppingCart,
  MdAttachMoney,
  MdStar,
} from "react-icons/md";
import { HiUsers } from "react-icons/hi2";
import { useSelector } from "react-redux";
import { NotAdmin } from "../../components/Global/NotAdmin";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import axios from "axios";
import CountUp from "react-countup"; // Import CountUp for the animated counter
import { Link } from "react-router-dom"; // Import Link
import { Loader } from "../../components/Global/Loader";
import { API_URL } from "../../config/api.config";

const keyStatsInitial = [
  {
    title: "Total Sales",
    value: 0,
    icon: <MdAttachMoney size={30} className="text-green-500" />,
    path: "/admin/totalsales",
  },
  {
    title: "Orders",
    value: 0,
    icon: <MdShoppingCart size={30} className="text-blue-500" />,
    path: "/admin/orders",
  },
  {
    title: "Products",
    value: 0,
    icon: <MdStar size={30} className="text-yellow-500" />,
    path: "/admin/products",
  },
  {
    title: "Growth",
    value: 0,
    icon: <MdTrendingUp size={30} className="text-red-500" />,
    path: "/admin/growth",
  },
  {
    title: "Users",
    value: 0,
    icon: <HiUsers size={30} className="text-purple-500" />,
    path: "/admin/allusers",
  },
];

// const API_URL = import.meta.env.VITE_API_KEY;

export const Dashboard = ({ toggleDrawer }) => {
  const { isLogin, user, authLoading } = useSelector((state) => state.user);

  const [keyStats, setKeyStats] = useState(keyStatsInitial);
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };

        const response = await axios.get(
          `${API_URL}/api/v8/dash/dashboard`,
          config
        );
        const data = response.data;

        setKeyStats([
          {
            title: "Total Sales",
            value: data.totalSales,
            icon: <MdAttachMoney size={30} className="text-green-500" />,
            path: "/admin/totalsales",
          },
          {
            title: "Orders",
            value: data.totalOrders,
            icon: <MdShoppingCart size={30} className="text-blue-500" />,
            path: "/admin/orders",
          },
          {
            title: "Products",
            value: data.totalProducts,
            icon: <MdStar size={30} className="text-yellow-500" />,
            path: "/admin/products",
          },
          {
            title: "Growth",
            value: 0,
            icon: <MdTrendingUp size={30} className="text-red-500" />,
            path: "/admin/growth",
          },
          {
            title: "Users",
            value: data.totalUsers,
            icon: <HiUsers size={30} className="text-purple-500" />,
            path: "/admin/allusers",
          },
        ]);

        setRecentOrders(data.recentOrder || []);
        setRecentUsers(data.recentUser || []);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  return (
    <div
      id="drawer-container"
      className="min-h-screen relative z-0 md:pt-40 pt-24 bg-gray-100 mb-24"
    >
      {isLogin ? (
        user.isAdmin ? (
          <>
            <button className="pl-1 pt-3 fixed">
              <HiBars3BottomLeft onClick={toggleDrawer(true)} size={35} />
            </button>
            <div className="px-14 pt-3">
              <h1 className="text-2xl mt-2 dashboard-heading-font font-bold text-gray-800">
                Welcome to the Dashboard
              </h1>
            </div>

            <div className="px-12 pt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {keyStats.map((stat) => (
                <Link
                  key={stat.title}
                  to={stat.path}
                  className="bg-white p-6 rounded-lg shadow-md flex items-center"
                >
                  <div className="p-4 bg-gray-100 rounded-full">
                    {stat.icon}
                  </div>
                  <div className="ml-4">
                    <p className="text-lg cursive-font font-semibold text-gray-700">
                      {stat.title}
                    </p>
                    <p className="text-2xl philosopher-font font-bold text-gray-900">
                      {stat.title === "Growth" ? null : (
                        <CountUp
                          start={0}
                          end={stat.value}
                          duration={2}
                          separator=","
                        />
                      )}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="px-12 pt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl dashboard-heading-font font-extrabold text-gray-800 mb-4">
                  Recent Orders
                </h2>
                <ul>
                  {recentOrders.map((order) => (
                    <li
                      key={order._id}
                      className="flex justify-between py-2 border-b"
                    >
                      <div>
                        <p className="cursive-font text-gray-700 font-semibold">
                          {order.items[0]?.title}
                        </p>
                        <p className="text-gray-600">{order.userId?.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="cursive-font text-gray-700">
                          {new Date(order.placedAt).toLocaleDateString()}
                        </p>
                        <p className="philosopher-font text-gray-900 font-bold">
                          {order.totalAmount}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl dashboard-heading-font font-extrabold text-gray-800 mb-4">
                  Recent Users
                </h2>
                <ul>
                  {recentUsers.map((user) => (
                    <li
                      key={user.email}
                      className="flex justify-between py-2 border-b"
                    >
                      <div>
                        <p className="cursive-font text-gray-700 font-semibold">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-gray-600">{user.email}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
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

export default Dashboard;
