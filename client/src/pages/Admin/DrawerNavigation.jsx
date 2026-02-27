import React from 'react'
import { Drawer } from '@mui/material'
import { RxCross2 } from "react-icons/rx";
import { Link } from 'react-router-dom'


export const DrawerNavigation = ({ drawerOpen, toggleDrawer }) => {

    return (
        <>


            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
                ModalProps={{
                    container: document.getElementById('drawer-container'),
                    style: { position: 'absolute' }
                }}
            >
                <div
                    role="presentation"
                    onClick={toggleDrawer(false)}
                    onKeyDown={toggleDrawer(false)}
                    className="pt-28 w-64 text-black "
                >
                    <div>
                        <button className='pl-4 pt-14 mt-4  flex justify-start  '>
                            <RxCross2 size={20} />
                        </button>
                        <div className='flex justify-center'>
                            <img src="/assets/images/dkrajLogoVariant1Black.png" alt="dkrajLogo" className='w-36' />
                        </div>

                        <div className='flex flex-col pl-8 gap-6 pt-10'>
                            <Link to="/admin/dashboard">Dashboard</Link>
                            <Link to="/admin/orders" >Orders</Link>
                            <Link to="/admin/return-orders" >Return Orders</Link>
                            <Link to="/admin/cancelled-orders" >Cancelled Orders</Link>
                            <Link to="/admin/products" >Products</Link>
                            <Link to="/admin/conversionratepage" >Rate Coversion</Link>
                            <Link to="/admin/add-discount" >Add Discount</Link>
                            <Link to="/admin/add-product" >Add Product</Link>
                            {/* <Link to="/admin/allusers" >User Report</Link> */}
                            <Link to="/admin/reports" >Reports</Link>
                            {/* <Link to="/admin/sales-report" >Sales Report</Link> */}
                        </div>
                    </div>

                </div>
            </Drawer>


        </>
    )
}
