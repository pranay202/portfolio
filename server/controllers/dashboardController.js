import Order from '../models/orderModel.js'; 
import Product from '../models/productModel.js'; 
import User from '../models/userModel.js'; 

export const getTotalSales = async () => {
  try {
    const totalSales = await Order.aggregate([
      { $match: { deliveryStatus: 'delivered' } }, 
      { $group: { _id: null, totalSales: { $sum: '$totalAmount' } } } 
    ]);
    return totalSales[0]?.totalSales || 0; 
  } catch (error) {
    console.error("Error fetching total sales:", error);
    return 0; 
  }
};

export const getTotalNonReturnOrders = async () => {
  try {
    const totalNonReturnOrders = await Order.countDocuments({
      $or: [{ returnStatus: null }, { returnStatus: { $ne: 'completed' } }]
    });
    return totalNonReturnOrders;
  } catch (error) {
    console.error("Error fetching non-return orders:", error);
    return 0;
  }
};


export const getTotalOrders = async () => {
  const totalOrders = await Order.countDocuments();
  return totalOrders;
};

export const getTotalProducts = async () => {
  const totalProducts = await Product.countDocuments();
  return totalProducts;
};

export const getTotalUsers = async () => {
  const totalUsers = await User.countDocuments();
  return totalUsers;
};

// Fetch the two most recent orders
export const getRecentOrder = async () => {
  const recentOrders = await Order.find().sort({ placedAt: -1 }).limit(2);
  return recentOrders; // Return the array of the two most recent orders
};

export const getRecentUsers = async () => {
  try {
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(2).select('firstName lastName email');
    return recentUsers;
  } catch (error) {
    console.error("Error fetching recent users:", error);
    return [];
  }
};

export const getDashboardData = async (req, res) => {
  try {
    const totalSales = await getTotalSales();
    const totalOrders = await getTotalOrders();
    const totalProducts = await getTotalProducts();
    const totalUsers = await getTotalUsers();
    const recentOrder = await getRecentOrder(); // Now returns two recent orders
    const recentUser = await getRecentUsers();
    const totalNonReturnOrders = await getTotalNonReturnOrders();

    res.status(200).json({
      totalSales,
      totalOrders,
      totalProducts,
      totalUsers,
      totalNonReturnOrders,
      recentOrder, // Includes the array of two recent orders
      recentUser,
    });
  } catch (error) {
    console.error("Error in dashboard data:", error);
    res.status(500).json({ error: error.message });
  }
};

const calculateGrowth = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

const getSalesAndOrders = async (startDate, endDate) => {
  const salesData = await Order.aggregate([
    { $match: { placedAt: { $gte: startDate, $lt: endDate }, deliveryStatus: 'delivered' } },
    { $group: { _id: null, totalSales: { $sum: '$totalAmount' }, totalOrders: { $sum: 1 } } }
  ]);
  return salesData[0] || { totalSales: 0, totalOrders: 0 };
};

export const getGrowthData = async (req, res) => {
  try {
    const now = new Date();
    const lastWeek = new Date(now);
    lastWeek.setDate(now.getDate() - 7);
    const prevWeek = new Date(lastWeek);
    prevWeek.setDate(prevWeek.getDate() - 7);
    
    const lastMonth = new Date(now);
    lastMonth.setMonth(now.getMonth() - 1);
    const prevMonth = new Date(lastMonth);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    
    const lastQuarter = new Date(now);
    lastQuarter.setMonth(now.getMonth() - 3);
    const prevQuarter = new Date(lastQuarter);
    prevQuarter.setMonth(prevQuarter.getMonth() - 3);
    
    const lastYear = new Date(now);
    lastYear.setFullYear(now.getFullYear() - 1);
    const prevYear = new Date(lastYear);
    prevYear.setFullYear(prevYear.getFullYear() - 1);

    const [weekly, prevWeekly] = await Promise.all([
      getSalesAndOrders(lastWeek, now),
      getSalesAndOrders(prevWeek, lastWeek),
    ]);
    
    const [monthly, prevMonthly] = await Promise.all([
      getSalesAndOrders(lastMonth, now),
      getSalesAndOrders(prevMonth, lastMonth),
    ]);
    
    const [quarterly, prevQuarterly] = await Promise.all([
      getSalesAndOrders(lastQuarter, now),
      getSalesAndOrders(prevQuarter, lastQuarter),
    ]);
    
    const [yearly, prevYearly] = await Promise.all([
      getSalesAndOrders(lastYear, now),
      getSalesAndOrders(prevYear, lastYear),
    ]);

    res.status(200).json({
      weekly: {
        totalSales: weekly.totalSales,
        totalOrders: weekly.totalOrders,
        growthSales: calculateGrowth(weekly.totalSales, prevWeekly.totalSales),
        growthOrders: calculateGrowth(weekly.totalOrders, prevWeekly.totalOrders),
      },
      monthly: {
        totalSales: monthly.totalSales,
        totalOrders: monthly.totalOrders,
        growthSales: calculateGrowth(monthly.totalSales, prevMonthly.totalSales),
        growthOrders: calculateGrowth(monthly.totalOrders, prevMonthly.totalOrders),
      },
      quarterly: {
        totalSales: quarterly.totalSales,
        totalOrders: quarterly.totalOrders,
        growthSales: calculateGrowth(quarterly.totalSales, prevQuarterly.totalSales),
        growthOrders: calculateGrowth(quarterly.totalOrders, prevQuarterly.totalOrders),
      },
      yearly: {
        totalSales: yearly.totalSales,
        totalOrders: yearly.totalOrders,
        growthSales: calculateGrowth(yearly.totalSales, prevYearly.totalSales),
        growthOrders: calculateGrowth(yearly.totalOrders, prevYearly.totalOrders),
      },
    });
  } catch (error) {
    console.error('Error fetching growth data:', error);
    res.status(500).json({ error: error.message });
  }
};
