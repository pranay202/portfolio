import React, { useContext, useEffect, useRef, useState } from "react";
import { MdAttachMoney, MdTrendingUp, MdShoppingCart, MdStore, MdArrowDownward, MdAssignmentReturn } from "react-icons/md";
import CountUp from "react-countup";
import { useSelector, useDispatch } from "react-redux";
import { getGrowthData, getDashboardData } from "../../actions/dashboardActions"; 
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { Loader } from "../../components/Global/Loader";
import { useNavigate } from "react-router-dom";
//import * as XLSX from 'xlsx';
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { fetchAllOrders } from "../../actions/orderActions";

const TotalSales = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const salesRef = useRef();
    const { isLogin, user, authLoading } = useSelector((state) => state.user);
    const { growthData, loading, error, dashboardData, loading: dashboardLoading } = useSelector((state) => state.dashboard);
    const cancelledOrdersCount = useSelector((state) => state.order.cancelledOrdersCount);
    const returnedOrdersCount = useSelector((state) => state.order.returnedOrdersCount);

    const clientIP = useContext(ClientIPContext);
    const { currencySymbol } = useContext(CurrencyContext);
    const [authChecked, setAuthChecked] = useState(false);

    useEffect(() => {
        dispatch(getGrowthData());
        dispatch(getDashboardData());
        dispatch(fetchAllOrders());
    }, []); // ✅ Now it runs only once    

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

    if (authChecked && (!isLogin || !user?.isAdmin)) {
        return <UnAuthorized />;
    }
    if (loading || dashboardLoading) return <div className="h-screen flex justify-center items-center"><Loader /></div>;
    if (error) return <p className="text-red-600 text-xl text-center">{error}</p>;

    const totalSales = growthData.yearly.totalSales;
    const growthPercentage = growthData.yearly.growthSales;
    const totalLoss = growthPercentage < 0 ? (Math.abs(growthPercentage) / 100) * totalSales : 0;

    const salesData = {
        totalProductsSold: growthData.yearly.totalOrders,
        totalProfit: totalSales,
        totalLoss: totalLoss,
        lastMonthSales: growthData.monthly.totalSales,
        yearlySales: totalSales,
        returnedProducts: dashboardData.returnedProducts,
    };

    // Function to trigger print
//     const handlePrint = () => {
//       const printContent = salesRef.current.innerHTML;
//       const originalContent = document.body.innerHTML;
//       document.body.innerHTML = printContent;
//       window.print();
//       document.body.innerHTML = originalContent;
//       window.location.reload(); // Reload to restore original state
//   };

    // Function to export data (Placeholder)
    const handleExportToExcel = async () => {
        const { utils, writeFile } = await import("xlsx");
      
        const exportData = [
          { "Metric": "Total Products Sold", "Value": salesData.totalProductsSold },
          { "Metric": "Total Profit Earned", "Value": `₹${salesData.totalProfit}` },
          { "Metric": "Total Loss", "Value": `₹${salesData.totalLoss}` },
          { "Metric": "Last Month Sales", "Value": `₹${salesData.lastMonthSales}` },
          { "Metric": "Yearly Sales", "Value": `₹${salesData.yearlySales}` },
          { "Metric": "Returned Products", "Value": returnedOrdersCount },
          { "Metric": "Cancelled Products", "Value": cancelledOrdersCount },
        ];
      
        const ws = utils.json_to_sheet(exportData);
        const wb = utils.book_new();
        utils.book_append_sheet(wb, ws, "Sales_Report");
        writeFile(wb, "Sales_Report.xlsx");
      };      
  

    return (
        <div className="bg-[#F9F7F5] min-h-screen font-sans py-12 px-6 md:px-20 lg:px-32 pt-32 md:pt-48">
            <h1 className="heading-font text-3xl md:text-5xl font-bold text-[#b87253] mb-12 text-center">
                Sales Dashboard
            </h1>

            <div ref={salesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <StatCard icon={MdShoppingCart} title="Total Products Sold" value={salesData.totalProductsSold} />
                <StatCard icon={MdAttachMoney} title="Total Profit Earned" value={salesData.totalProfit} prefix={currencySymbol} />
                <StatCard icon={MdArrowDownward} title="Total Loss" value={salesData.totalLoss} prefix={currencySymbol} />
                <StatCard icon={MdTrendingUp} title="Last Month Sales" value={salesData.lastMonthSales} prefix={currencySymbol} />
                <StatCard icon={MdStore} title="Yearly Sales" value={salesData.yearlySales} prefix={currencySymbol} />
                <StatCard icon={MdAssignmentReturn} title="Returned Products" value={returnedOrdersCount} />
                <StatCard icon={MdAssignmentReturn} title="Cancelled Products" value={cancelledOrdersCount} />
            </div>

            {/* Buttons Section */}
            <div className="flex justify-center mt-14 space-x-4">
                <button
                    onClick={() => navigate("/admin/dashboard")}
                    className="px-4 py-2 bg-transparent text-[#232222] font-semibold border-2 border-[#b87253] border-opacity-35 shadow-lg rounded hover:bg-[#b87253] hover:text-white transition"
                >
                    Back to Dashboard
                </button>
                {/* <button
                    onClick={handlePrint}
                    className="px-4 py-2 bg-blue-500 text-white font-semibold shadow-lg rounded hover:bg-blue-600 transition"
                >
                    Print Report
                </button> */}
                <button
                    onClick={handleExportToExcel}
                    className="px-4 py-2 bg-green-500 text-white font-semibold shadow-lg rounded hover:bg-green-600 transition"
                >
                    Export to Excel
                </button>
            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, title, value, prefix = "" }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <Icon size={50} className="text-[#b87253] flex-shrink-0" />
        <div className="ml-4">
            <p className="heading-font text-lg font-semibold text-[#232222]">{title}</p>
            <p className="cursive-font text-2xl text-[#555555]">
                <CountUp start={0} end={value} duration={2} separator="," prefix={prefix} />
            </p>
        </div>
    </div>
);

export default TotalSales;
