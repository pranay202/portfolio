import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsAdmin } from "../../actions/productActions";
import { MaterialReactTable } from "material-react-table";
import { Loader } from "../../components/Global/Loader";
//import * as XLSX from "xlsx";
//import { saveAs } from "file-saver";
import SalesReport from "./SalesReport";

const Reports = () => {
    const dispatch = useDispatch();
    const { productsAdmin, loading } = useSelector((state) => state.product);
    const [filter, setFilter] = useState("monthly");
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    useEffect(() => {
        dispatch(getProductsAdmin());
    }, [dispatch]);

    const filteredProducts = useMemo(() => {
        if (!productsAdmin?.length) return [];
        const now = new Date();
        const filterYear = selectedYear;

        return productsAdmin.filter(({ createdAt }) => {
            const productDate = new Date(createdAt);
            const productYear = productDate.getFullYear();
            const productMonth = productDate.getMonth();

            if (productYear !== filterYear) return false;

            switch (filter) {
                case "monthly":
                    return productMonth === now.getMonth();
                case "q4":
                    return productMonth >= 0 && productMonth <= 2; // Jan - Mar
                case "q1":
                    return productMonth >= 3 && productMonth <= 5; // Apr - Jun
                case "q2":
                    return productMonth >= 6 && productMonth <= 8; // Jul - Sep
                case "q3":
                    return productMonth >= 9 && productMonth <= 11; // Oct - Dec
                case "yearly":
                    return true;
                default:
                    return false;
            }
        });
    }, [productsAdmin, filter, selectedYear]);

    const capitalizeWords = (str) => str.replace(/\b\w/g, (char) => char.toUpperCase());

    const getCategoryCount = useCallback(() => {
        return filteredProducts.reduce((acc, { category }) => {
            const formattedCategory = capitalizeWords(category);
            acc[formattedCategory] = (acc[formattedCategory] || 0) + 1;
            return acc;
        }, {});
    }, [filteredProducts]);

    const exportToExcel = useCallback(async () => {
        const { utils, writeFile } = await import("xlsx");
    
        let periodLabel = "";
        let fileName = "Product_Report";
    
        switch (filter) {
            case "monthly":
                periodLabel = `Month: ${new Date().toLocaleString("default", { month: "long" })} ${selectedYear}`;
                fileName += `_${new Date().toLocaleString("default", { month: "long" })}_${selectedYear}`;
                break;
            case "q4":
                periodLabel = `Quarter: Q4 (Jan - Mar) ${selectedYear}`;
                fileName += `_Q4_${selectedYear}`;
                break;
            case "q1":
                periodLabel = `Quarter: Q1 (Apr - Jun) ${selectedYear}`;
                fileName += `_Q1_${selectedYear}`;
                break;
            case "q2":
                periodLabel = `Quarter: Q2 (Jul - Sep) ${selectedYear}`;
                fileName += `_Q2_${selectedYear}`;
                break;
            case "q3":
                periodLabel = `Quarter: Q3 (Oct - Dec) ${selectedYear}`;
                fileName += `_Q3_${selectedYear}`;
                break;
            case "yearly":
                periodLabel = `Year: ${selectedYear}`;
                fileName += `_${selectedYear}`;
                break;
            default:
                periodLabel = "Custom Report";
        }
    
        const categoryCount = getCategoryCount();
    
        // Properly structured data with headers
        const data = [
            ["Report Period", periodLabel], // Add the report period row
            [],
            ["Item Category", "Total No of Products Added"], // Headers
            ...Object.entries(categoryCount).map(([category, count]) => [category, count]), // Data rows
            ["Total of All Item Categories", filteredProducts.length] // Total row
        ];
    
        const ws = utils.aoa_to_sheet(data); // Use aoa_to_sheet to include headers properly
        const wb = utils.book_new();
        utils.book_append_sheet(wb, ws, "Report");
    
        writeFile(wb, `${fileName}.xlsx`);
    }, [getCategoryCount, filteredProducts.length, filter, selectedYear]);    

    const columns = useMemo(() => [
        { accessorKey: "category", header: "Item Category" },
        { accessorKey: "count", header: "Total No of Products Added" }
    ], []);

    const tableData = [
        ...Object.entries(getCategoryCount()).map(([category, count]) => ({ category, count })),
        { category: "Total of All Item Categories", count: filteredProducts.length }
    ];
    

    return (
        <div className="min-h-screen pt-24 md:pt-44 pb-20 bg-[#f9f7f5]">
            <div className="text-center pt-6">
                <p className="heading-font text-3xl font-bold text-gray-800 mb-4">Product Reports</p>
            </div>
           {/* Filter Dropdowns */}
           <div className="mb-4 text-center">
                <label className="heading-font mr-2 font-semibold">Filter by:</label>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="cursive-font border p-2 rounded">
                    <option value="monthly">Monthly</option>
                    <option value="q1">First Quarter (Apr - Jun)</option>
                    <option value="q2">Second Quarter (Jul - Sep)</option>
                    <option value="q3">Third Quarter (Oct - Dec)</option>
                    <option value="q4">Fourth Quarter (Jan - Mar)</option>
                    <option value="yearly">Yearly</option>
                </select>

                <label className="heading-font ml-4 mr-2 font-semibold">Year:</label>
                <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="cursive-font border p-2 rounded">
                    {Array.from({ length: 100 }, (_, i) => {
                        const year = new Date().getFullYear() - i;
                        return <option key={year} value={year}>{year}</option>;
                    })}
                </select>
            </div>
            {loading ? (
                <div className="flex items-center justify-center mt-36">
                    <Loader />
                </div>
            ) : (
                <div className="cursive-font md:px-12 px-5 pt-2">
                    <MaterialReactTable
                        columns={[
                            { accessorKey: "category", header: "Item Category" },
                            { accessorKey: "count", header: "Total No of Products Added" }
                        ]}
                        data={[
                            ...Object.entries(getCategoryCount()).map(([category, count]) => ({ category, count })),
                            { category: "Total of All Item Categories", count: filteredProducts.length }
                        ]}
                        enableColumnVisibilityToggle={false}
                        enableDensityToggle={false}
                        enableFullScreenToggle={false}
                        muiTableContainerProps={{ sx: { height: "60vh" } }}
                        muiTableHeadCellProps={{ sx: { fontSize: "1.25rem", backgroundColor: "#b87253", color: "#f9f7f5", fontWeight: "bold" } }}
                        muiTableHeadRowProps={{ sx: { backgroundColor: "#b87253" } }}
                    />
                </div>
            )}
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
            <div><SalesReport /></div>
        </div>
    );
};

export default Reports;
