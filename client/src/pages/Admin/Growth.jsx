import React, { useContext, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getGrowthData } from "../../actions/dashboardActions";
import { Loader } from "../../components/Global/Loader";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from "chart.js";
//import * as XLSX from "xlsx";
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export const Growth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const reportRef = useRef(); // Ref for printing
    const salesChartRef = useRef();
    const ordersChartRef = useRef();

    const { growthData, loading, error } = useSelector((state) => state.dashboard);

    const clientIP = useContext(ClientIPContext);
      const { currencySymbol } = useContext(CurrencyContext);

    useEffect(() => {
        dispatch(getGrowthData());
    }, [dispatch]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    if (error) {
        return <p className="text-red-600 text-xl text-center">{error}</p>;
    }

    // Chart Data
    const salesChartData = {
        labels: ["Weekly", "Monthly", "Quarterly", "Yearly"],
        datasets: [
            {
                label: "Total Sales",
                data: [
                    growthData.weekly.totalSales,
                    growthData.monthly.totalSales,
                    growthData.quarterly.totalSales,
                    growthData.yearly.totalSales,
                ],
                borderColor: "#b87253",
                backgroundColor: "rgba(184, 114, 83, 0.2)",
                tension: 0.4,
                pointBackgroundColor: "#b87253",
                pointBorderColor: "#fff",
                pointRadius: 5,
            },
        ],
    };

    const ordersChartData = {
        labels: ["Weekly", "Monthly", "Quarterly", "Yearly"],
        datasets: [
            {
                label: "Total Orders",
                data: [
                    growthData.weekly.totalOrders,
                    growthData.monthly.totalOrders,
                    growthData.quarterly.totalOrders,
                    growthData.yearly.totalOrders,
                ],
                borderColor: "#232222",
                backgroundColor: "rgba(35, 34, 34, 0.2)",
                tension: 0.4,
                pointBackgroundColor: "#232222",
                pointBorderColor: "#fff",
                pointRadius: 5,
            },
        ],
    };

    // Print Report Function
    const handlePrint = () => {
        const salesCanvas = salesChartRef.current.canvas;
        const ordersCanvas = ordersChartRef.current.canvas;

        const salesImage = salesCanvas.toDataURL("image/png");
        const ordersImage = ordersCanvas.toDataURL("image/png");

        const printContent = reportRef.current.cloneNode(true);
        const salesImgElement = document.createElement("img");
        salesImgElement.src = salesImage;
        salesImgElement.style.width = "100%";
        salesImgElement.style.marginTop = "20px";

        const ordersImgElement = document.createElement("img");
        ordersImgElement.src = ordersImage;
        ordersImgElement.style.width = "100%";
        ordersImgElement.style.marginTop = "20px";

        printContent.appendChild(salesImgElement);
        printContent.appendChild(ordersImgElement);

        const printWindow = window.open("", "_self");
        printWindow.document.body.innerHTML = printContent.innerHTML;
        printWindow.print();
        window.location.reload();
    };

    // Export to Excel Function
    const exportToExcel = async () => {
        const XLSX = await import("xlsx"); // Dynamically import xlsx
        const dataToExport = Object.entries(growthData).map(([key, value]) => ({
            Period: key,
            "Total Sales": value.totalSales,
            "Total Orders": value.totalOrders,
            "Growth Sales (%)": value.growthSales,
            "Growth Orders (%)": value.growthOrders,
        }));

        const worksheet = XLSX.utils.json_to_sheet(dataToExport);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Growth Report");
        XLSX.writeFile(workbook, "Growth_Report.xlsx");
    };

    return (
        <div className="min-h-screen bg-[#f9f7f5] flex flex-col justify-center items-center py-10 px-5 pt-36 md:pt-48">
            <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-4xl">
                <h1 className="heading-font text-2xl font-semibold text-[#232222] text-center mb-6">
                    Growth Overview
                </h1>

                {/* Growth Stats */}
                <div ref={reportRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    {Object.entries(growthData).map(([key, value]) => (
                        <div key={key} className="bg-[#f9f7f5] border border-[#EAE3D4] rounded-md p-4">
                            <h2 className="cursive-font text-lg font-medium text-[#b87253] capitalize">{key}</h2>
                            <p className="text-[#232222] text-md mt-1">Total Sales: {currencySymbol}{value.totalSales}</p>
                            <p className="text-[#232222] text-md">Total Orders: {value.totalOrders}</p>
                            <p className="text-[#232222] text-md">Growth Sales: {value.growthSales}%</p>
                            <p className="text-[#232222] text-md">Growth Orders: {value.growthOrders}%</p>
                        </div>
                    ))}
                </div>

                {/* Sales Growth Graph */}
                <div className="bg-[#f9f7f5] border border-[#EAE3D4] rounded-md p-4 mb-6">
                    <h2 className="cursive-font text-lg font-medium text-[#b87253] text-center mb-4">
                        Sales Growth
                    </h2>
                    <Line ref={salesChartRef} data={salesChartData} />
                </div>

                {/* Orders Growth Graph */}
                <div className="bg-[#f9f7f5] border border-[#EAE3D4] rounded-md p-4">
                    <h2 className="cursive-font text-lg font-medium text-[#b87253] text-center mb-4">
                        Orders Growth
                    </h2>
                    <Line ref={ordersChartRef} data={ordersChartData} />
                </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-2 bg-[#b87253] text-white rounded-md hover:bg-[#a06042] transition"
                >
                    Back To Dashboard
                </button>

                <button
                    onClick={handlePrint}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                    Print Report
                </button>

                <button
                    onClick={exportToExcel}
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                >
                    Save as Excel
                </button>
            </div>
        </div>
    );
};
