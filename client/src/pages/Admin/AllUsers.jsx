import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../actions/userActions";
//import * as XLSX from "xlsx";
import { Loader } from "../../components/Global/Loader";
import { verifyLoginRequest } from "../../slices/userSlice";

const AllUsers = () => {
  const dispatch = useDispatch();
  const tableRef = useRef();
  const { isLogin, user } = useSelector((state) => state.user);
  
  const { loading, allUsers, error } = useSelector(
    (state) => state.user
  );
  const [authChecked, setAuthChecked] = useState(false);

  // useEffect(() => {
  //   dispatch(verifyLoginRequest());
  // }, [dispatch]);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  
  // useEffect(() => {
  //   if (loading) console.log("Fetching users...");
  //   if (allUsers?.length) console.log("Users fetched successfully:", allUsers);
  //   if (error) console.error("Error fetching users:", error);
  // }, [loading, allUsers, error]);

  
  useEffect(() => {
      if (isLogin !== undefined && user !== undefined) {
        setAuthChecked(true);
      }
    }, [isLogin, user]);
    
    if (!authChecked) {
      return (
        <div className="h-screen flex justify-center items-center">
          <Loader />
        </div>
      );
    }

  // const handlePrint = () => {
  //   const printContent = tableRef.current.innerHTML;
  //   const originalContent = document.body.innerHTML;
  //   document.body.innerHTML = printContent;
  //   window.print();
  //   document.body.innerHTML = originalContent;
  //   window.location.reload(); // Reload to restore original state
  // };

  const handleExportToExcel = async () => {
    const XLSX = await import("xlsx"); // Dynamically import xlsx
    const ws = XLSX.utils.table_to_sheet(tableRef.current);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users_Report");
    XLSX.writeFile(wb, "Users_Report.xlsx");
  };  

  return (
    <div className="pt-36 md:pt-48 px-4">
      <div className="max-w-6xl mx-auto p-6 bg-[#f9f7f5] rounded-lg shadow-md border border-[#fddc95] border-opacity-40 overflow-x-auto">
        <h1 className="text-center text-2xl font-bold text-[#b87253] mb-6">
          All Users
        </h1>
        {loading ? (
          <p className="text-center text-[#232222]">Loading users...</p>
        ) : allUsers.length > 0 ? (
          <div ref={tableRef} className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#bc9d5a] text-white">
                  <th className="py-3 px-4 border">Sl. No.</th>
                  <th className="py-3 px-4 border">Name</th>
                  <th className="py-3 px-4 border">Email</th>
                  <th className="py-3 px-4 border">Country</th>
                  <th className="py-3 px-4 border">Mobile Number</th>
                  <th className="py-3 px-4 border">Role</th>
                  <th className="py-3 px-4 border">DOB</th>
                  <th className="py-3 px-4 border">
                    Date of Account Creation by Customer
                  </th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((user, index) => (
                  <tr
                    key={user._id}
                    className="odd:bg-[#f9f7f5] even:bg-white hover:bg-[#f9f7f5]"
                  >
                    <td className="py-2 px-4 border">{index + 1}</td>
                    <td className="py-2 px-4 border">
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="py-2 px-4 border">{user.email}</td>
                    <td className="py-2 px-4 border">
                    {user.country || "Not Added"}
                    </td>
                    <td className="py-2 px-4 border">
                    {user.phoneNo || "Not Added"}
                    </td>
                    <td className="py-2 px-4 border">
                      {user.isAdmin ? "Admin" : "Customer"}
                    </td>
                    <td className="py-2 px-4 border">
                      {user.dob
                        ? new Date(user.dob).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "numeric",
                            year: "numeric",
                          })
                        : "N/A"}
                    </td>
                    <td className="py-2 px-4 border">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-[#232222] mt-4">No users found.</p>
        )}
        <div className="flex flex-col sm:flex-row justify-center mt-4 gap-4">
          {/* <button
            onClick={handlePrint}
            className="px-4 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Generate Report
          </button> */}
          <button
            onClick={handleExportToExcel}
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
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
    </div>
  );
};

export default AllUsers;
