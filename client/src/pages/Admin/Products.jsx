import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getProductsAdmin,
  deleteProductAdmin,
} from "../../actions/productActions";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { IconButton, Dialog } from "@mui/material";
import { Loader } from "../../components/Global/Loader";
import { MdEdit, MdDelete } from "react-icons/md";
import { NotAdmin } from "../../components/Global/NotAdmin";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { MaterialReactTable } from "material-react-table";
import { useNavigate } from "react-router-dom";

export const Products = ({ toggleDrawer }) => {
  const { productsAdmin, loading } = useSelector((state) => state.product);
  const { isLogin, user, authLoading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [selectedProductID, setSelectedProductID] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    dispatch(getProductsAdmin());
  }, [productsAdmin.length, dispatch]);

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

  const handleDeleteProduct = () => {
    dispatch(deleteProductAdmin(selectedProductID));
    handleClose();
  };

  const handleDeleteClickOpen = (productID) => {
    setSelectedProductID(productID);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProductID(null);
  };

  const exportToExcel = async () => {
    const [{ utils, write }, { saveAs }] = await Promise.all([
      import("xlsx"),
      import("file-saver"),
    ]);

    const dataToExport = productsAdmin.map((product) => ({
      ProductID: product.productID,
      ProductCode: product.productCode,
      Title: product.title,
      Category: product.category,
      Description: product.desc,
      Gender: product.gender,
      MetalType: product.metalType,
      Purity: product.purity.join(", "),
      Size: product.size.join(", "),
      Weight: product.weight.join(", "),
      Color: product.color,
      Stock: product.stock,
      MadeToOrder: product.madeToOrder ? "Yes" : "No",
      Popular: product.popular ? "Yes" : "No",
      Packaging: product.packaging,
      CostPrice: product.costPrice,
      SellingPrice: product.sellingPrice,
      TotalPrice: product.totalPrice,
      Currency: product.currency,
      Country: product.country,
      CountryTax: product.countryTax,
      Labor: product.labor,
      CreatedAt: new Date(product.createdAt).toLocaleString(),
      UpdatedAt: new Date(product.updatedAt).toLocaleString(),
      Image1: product.img1,
      Image2: product.img2 || "N/A",
      Image3: product.img3 || "N/A",
      Image4: product.img4 || "N/A",
      Image5: product.img5 || "N/A",
    }));

    const worksheet = utils.json_to_sheet(dataToExport);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Products");

    const excelBuffer = write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(data, "Products.xlsx");
  };

  const columns = [
    { accessorKey: "productCode", header: "Product ID" },
    { accessorKey: "title", header: "Title" },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "totalPrice", header: "Price" },
    { accessorKey: "stock", header: "Stock" },
    {
      accessorKey: "actions",
      header: "Actions",
      Cell: ({ row }) => (
        <div>
          <IconButton
            aria-label="edit"
            onClick={() => {
              navigate(`/admin/product/edit/${row.original._id}`);
            }}
          >
            <MdEdit />
          </IconButton>
          <IconButton
            aria-label="delete"
            onClick={() => handleDeleteClickOpen(row.original._id)}
          >
            <MdDelete />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <>
      <div
        id="drawer-container"
        className="min-h-screen relative z-0 md:pt-40 pt-24 pb-20 bg-[#f9f7f5]"
      >
        {loading ? (
          <div className="flex items-center justify-center mt-36 ">
            <Loader />
          </div>
        ) : isLogin ? (
          user.isAdmin ? (
            <>
              <button className="pl-1 pt-3 fixed">
                <HiBars3BottomLeft onClick={toggleDrawer(true)} size={35} />
              </button>
              <div className="text-center pt-6">
                <p className="heading-font text-3xl font-bold text-gray-800 mb-4">
                  Manage Products
                </p>
              </div>
              <div className="md:px-12 px-5 pt-2 ">
                <MaterialReactTable
                  columns={columns}
                  data={productsAdmin}
                  enableColumnVisibilityToggle={false}
                  enableDensityToggle={false}
                  enableFullScreenToggle={false}
                  muiTableContainerProps={{ sx: { height: "60vh" } }}
                  muiTableHeadCellProps={{
                    sx: {
                      fontSize: "1.25rem", // Larger font size for column headers
                      backgroundColor: "#b87253", // Column color
                      color: "#f9f7f5", // Text color for better contrast
                      fontWeight: "bold",
                    },
                  }}
                  muiTableHeadRowProps={{
                    sx: {
                      backgroundColor: "#b87253", // Row background color
                    },
                  }}
                />
              </div>
              <div className="flex justify-center mb-4">
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded-lg mt-8"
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

        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <div className="py-7 px-10">
            <p
              id="alert-dialog-title"
              className="cursive-font text-xl font-bold"
            >
              {"Are you sure you want to remove this product?"}
            </p>
            <div className="mt-3">
              <p id="cursive-font alert-dialog-description">
                Deleting this product cannot be undone.
              </p>
              <p id="cursive-font alert-dialog-description">
                Please confirm if you want to proceed.
              </p>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <button
                className="heading-font bg-gray-300 text-black border border-black px-8 text-sm py-2"
                onClick={handleClose}
                color="primary"
              >
                Cancel
              </button>
              <button
                className="heading-font bg-black text-white border-black px-8 text-sm py-2"
                onClick={handleDeleteProduct}
                color="primary"
                autoFocus
              >
                Confirm
              </button>
            </div>
          </div>
        </Dialog>
      </div>
    </>
  );
};
