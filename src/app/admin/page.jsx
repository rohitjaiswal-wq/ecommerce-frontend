// "use client"

// import {
//   useEffect,
//   useState
// } from "react"

// import {
//   getProductAnalytics,getCustomerAnalytics,getOrderAnalytics,getRevenueAnalytics,getTopSellingProducts,getLowStockProducts,getLatestCustomers,getMonthlyOrdersAnalytics,getTopCustomers
// } from "@/services/dashboard.service"
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer
// } from "recharts"
// import {
//   useRouter
// } from "next/navigation"
// export default function AdminDashboard() {
//   const router =
//   useRouter()
//   const [activeTab, setActiveTab] =
//   useState("orders")
// const [customerStats,
//   setCustomerStats] =
//   useState(null)
// const [productStats,
//   setProductStats] =
//   useState(null)
//   const [orderStats,
//   setOrderStats] =
//   useState(null)
//   const [revenueStats,
//   setRevenueStats] =
//   useState(null)
//   const [
//   topProducts,
//   setTopProducts
// ] = useState([])
// const [
//   lowStockProducts,
//   setLowStockProducts
// ] = useState([])
// const [
//   latestCustomers,
//   setLatestCustomers
// ] = useState([])
// const [
//   monthlyOrders,
//   setMonthlyOrders
// ] = useState([])
// const [
//   topCustomers,
//   setTopCustomers
// ] = useState([])
//   const fetchProductAnalytics =
//   async () => {

//     try {

//       const response =
//         await getProductAnalytics()

//       setProductStats(
//         response.analytics
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchCustomerAnalytics =
//   async () => {

//     try {

//       const response =
//         await getCustomerAnalytics()

//       setCustomerStats(
//         response
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchOrderAnalytics =
//   async () => {

//     try {

//       const response =
//         await getOrderAnalytics()

//       setOrderStats(
//         response.analytics
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchRevenueAnalytics =
//   async () => {

//     try {

//       const response =
//         await getRevenueAnalytics()

//       setRevenueStats(
//         response.analytics
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchTopProducts =
//   async () => {

//     try {

//       const response =
//         await getTopSellingProducts()

//       setTopProducts(
//         response.products || []
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchLowStockProducts =
//   async () => {

//     try {

//       const response =
//         await getLowStockProducts()

//       setLowStockProducts(
//         response.products || []
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchLatestCustomers =
//   async () => {

//     try {

//       const response =
//         await getLatestCustomers()

//       setLatestCustomers(
//         response.customers || []
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchMonthlyOrders =
//   async () => {

//     try {

//       const response =
//         await getMonthlyOrdersAnalytics()

//       setMonthlyOrders(
//         response.analytics || []
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// const fetchTopCustomers =
//   async () => {

//     try {

//       const response =
//         await getTopCustomers()

//       setTopCustomers(
//         response.customers || []
//       )

//     } catch (error) {

//       console.log(error)
//     }
// }
// useEffect(() => {

//   fetchProductAnalytics()
//   fetchCustomerAnalytics()
//   fetchOrderAnalytics()
//   fetchRevenueAnalytics()
//   fetchTopProducts()
//   fetchLowStockProducts()
//   fetchLatestCustomers()
//   fetchMonthlyOrders()
//   fetchTopCustomers()
// }, [])
//   return (
//     <div>
//       <h1 className="text-4xl font-bold">
//         Admin Dashboard
//       </h1>

//    <div className="grid grid-cols-3 gap-6 mt-10">

//   <div
//     onClick={() =>
//       setActiveTab(
//         "orders"
//       )
//     }
//     className={`p-6 rounded-xl cursor-pointer

//       ${
//         activeTab === "orders"
//           ? "bg-white text-black"
//           : "bg-[#1a1a1a]"
//       }
//     `}
//   >

//     <h2 className="text-xl font-bold">
//       Orders
//     </h2>

//     <p className="text-3xl mt-4">
//   {
//     orderStats
//       ?.totalOrders || 0
//   }
// </p>

//   </div>

//   <div
//     onClick={() =>
//       setActiveTab(
//         "products"
//       )
//     }
//     className={`p-6 rounded-xl cursor-pointer

//       ${
//         activeTab === "products"
//           ? "bg-white text-black"
//           : "bg-[#1a1a1a]"
//       }
//     `}
//   >

//     <h2 className="text-xl font-bold">
//       Products
//     </h2>

//     <p className="text-3xl mt-4">
//       {
//         productStats
//           ?.totalProducts || 0
//       }
//     </p>

//   </div>

//   <div
//     onClick={() =>
//       setActiveTab(
//         "customers"
//       )
//     }
//     className={`p-6 rounded-xl cursor-pointer

//       ${
//         activeTab === "customers"
//           ? "bg-white text-black"
//           : "bg-[#1a1a1a]"
//       }
//     `}
//   >

//     <h2 className="text-xl font-bold">
//       Customers
//     </h2>

//    <p className="text-3xl mt-4">
//   {
//     customerStats
//       ?.totalCustomers || 0
//   }
// </p>

//   </div>

// </div>
// <div className="mt-10">

//   {
//     activeTab === "orders" && (
      

//       <div className="bg-[#1a1a1a] p-6 rounded-xl">
        

//         <h2 className="text-2xl font-bold mb-4">
//           Order Analytics
//         </h2>

//        <div className="grid grid-cols-4 gap-4">

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Total Orders</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.totalOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Pending Payment</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.pendingPaymentOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Pending</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.pendingOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Processing</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.processingOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Shipped</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.shippedOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Delivered</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.deliveredOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Cancelled</h3>

//     <p className="text-3xl mt-3">

//       {
//         orderStats?.cancelledOrders || 0
//       }

//     </p>

//   </div>

//   <div className="bg-black p-6 rounded-xl">

//     <h3>Revenue</h3>

//     <p className="text-3xl mt-3">

//       ₹
//       {
//         orderStats?.totalRevenue || 0
//       }

//     </p>

//   </div>

// </div>

//       <div className="bg-[#1a1a1a] p-6 rounded-xl mt-8">

//   <h2 className="text-2xl font-bold mb-6">

//     Recent Orders

//   </h2>

//   <div className="overflow-x-auto">

//     <table className="w-full">

//       <thead>

//         <tr className="border-b border-gray-700">

//           <th className="text-left py-3">

//             Order ID

//           </th>

//           <th className="text-left py-3">

//             Customer

//           </th>

//           <th className="text-left py-3">

//             Email

//           </th>

//           <th className="text-left py-3">

//             Amount

//           </th>

//           <th className="text-left py-3">

//             Status

//           </th>

//           <th className="text-left py-3">

//             Date

//           </th>

//         </tr>

//       </thead>

//       <tbody>

//         {
//           orderStats
//             ?.recentOrders
//             ?.map(
//               (order) => (

//                <tr
//   key={order.id}

//   onClick={() =>
//     router.push(
//       `/admin/orders/${order.id}`
//     )
//   }

//   className="border-b border-gray-800 cursor-pointer hover:bg-[#2a2a2a]"
// >

//                   <td className="py-4">

//                     {order.id}

//                   </td>

//                   <td className="py-4">

//                     {
//                       order.user?.name
//                     }

//                   </td>

//                   <td className="py-4">

//                     {
//                       order.user?.email
//                     }

//                   </td>

//                   <td className="py-4">

//                     ₹
//                     {
//                       order.totalAmount
//                     }

//                   </td>

//                   <td className="py-4">

//                     {order.status}

//                   </td>

//                   <td className="py-4">

//                     {
//                       new Date(
//                         order.createdAt
//                       )
//                       .toLocaleDateString()
//                     }

//                   </td>

//                 </tr>

//               )
//             )
//         }

//       </tbody>

//     </table>

//   </div>

// </div>
//       <div className="grid grid-cols-3 gap-6 mt-8">

//   <div className="border p-6 rounded-xl">

//     <h3 className="text-lg font-semibold">

//       Total Revenue

//     </h3>

//     <p className="text-3xl mt-3">

//       ₹{
//         revenueStats
//           ?.totalRevenue || 0
//       }

//     </p>

//   </div>

//   <div className="border p-6 rounded-xl">

//     <h3 className="text-lg font-semibold">

//       Revenue Today

//     </h3>

//     <p className="text-3xl mt-3">

//       ₹{
//         revenueStats
//           ?.todayRevenue || 0
//       }

//     </p>

//   </div>

//   <div className="border p-6 rounded-xl">

//     <h3 className="text-lg font-semibold">

//       Revenue This Month

//     </h3>

//     <p className="text-3xl mt-3">

//       ₹{
//         revenueStats
//           ?.monthlyRevenue || 0
//       }

//     </p>

//   </div>

// </div>
// <div className="mt-10">

//   <h2 className="text-2xl font-bold mb-6">

//     Monthly Orders

//   </h2>

//   <div className="border rounded-xl p-6 bg-white">

//     <ResponsiveContainer
//       width="100%"
//       height={350}
//     >

//       <BarChart
//         data={monthlyOrders}
//       >

//         <CartesianGrid
//           strokeDasharray="3 3"
//         />

//         <XAxis
//           dataKey="month"
//         />

//         <YAxis />

//         <Tooltip />

//         <Bar
//           dataKey="orders"
//         />

//       </BarChart>

//     </ResponsiveContainer>

//   </div>

// </div>
// <div className="mt-10">

//   <h2 className="text-2xl font-bold mb-6">

//     Top Selling Products

//   </h2>

//   <div className="space-y-4">

//     {
//       topProducts.map(
//         (product) => (

//           <div
//             key={product.id}
//             className="border rounded-xl p-4 flex items-center gap-4"
//           >

//             {
//               product.thumbnail ? (

//                 <img
//                   src={
//                     product.thumbnail
//                   }
//                   alt={
//                     product.title
//                   }
//                   className="w-16 h-16 object-cover rounded"
//                 />

//               ) : (

//                 <div className="w-16 h-16 border rounded flex items-center justify-center">

//                   No Image

//                 </div>

//               )
//             }

//             <div className="flex-1">

//               <h3 className="font-semibold">

//                 {
//                   product.title
//                 }

//               </h3>

//               <p className="text-sm text-gray-500">

//                 Sold:
//                 {" "}
//                 {
//                   product.soldQuantity
//                 }

//               </p>

//             </div>

//             <div>

//               <p className="font-bold">

//                 ₹
//                 {
//                   product.revenue
//                 }

//               </p>

//             </div>
            

//           </div>

//         )
//       )
//     }

//   </div>

// </div>
// <div className="mt-10">

//   <h2 className="text-2xl font-bold mb-6">

//     Low Stock Products

//   </h2>

//   <div className="space-y-4">

//     {
//       lowStockProducts.map(
//         (product) => (

//           <div
//             key={product.id}
//             className="border rounded-xl p-4 flex items-center justify-between"
//           >

//             <div>

//               <h3 className="font-semibold">

//                 {product.title}

//               </h3>

//               <p>

//                 Stock:
//                 {" "}
//                 {product.stock}

//               </p>

//             </div>

//             <p className="font-bold">

//               ₹{product.price}

//             </p>

//           </div>

//         )
//       )
//     }

//   </div>

// </div>
//       </div>

//     )
//   }

//   {
//     activeTab === "products" && (

//       <div className="grid grid-cols-5 gap-4">

//         <div className="bg-[#1a1a1a] p-6 rounded-xl">
//           <h3>Total</h3>
//           <p className="text-3xl mt-3">
//             {
//               productStats?.totalProducts
//             }
//           </p>
//         </div>

//         <div className="bg-[#1a1a1a] p-6 rounded-xl">
//           <h3>Active</h3>
//           <p className="text-3xl mt-3">
//             {
//               productStats?.activeProducts
//             }
//           </p>
//         </div>

//         <div className="bg-[#1a1a1a] p-6 rounded-xl">
//           <h3>Draft</h3>
//           <p className="text-3xl mt-3">
//             {
//               productStats?.draftProducts
//             }
//           </p>
//         </div>

//         <div className="bg-[#1a1a1a] p-6 rounded-xl">
//           <h3>Archived</h3>
//           <p className="text-3xl mt-3">
//             {
//               productStats?.archivedProducts
//             }
//           </p>
//         </div>

//         <div className="bg-[#1a1a1a] p-6 rounded-xl">
//           <h3>Out Of Stock</h3>
//           <p className="text-3xl mt-3">
//             {
//               productStats?.outOfStockProducts
//             }
//           </p>
//         </div>

//       </div>

//     )
//   }

//   {
//   activeTab === "customers" && (

//     <div className="bg-[#1a1a1a] p-6 rounded-xl">

//       <h2 className="text-2xl font-bold mb-6">
//         Customer Analytics
//       </h2>

//       <div className="overflow-x-auto">

//         <table className="w-full">

//           <thead>

//             <tr className="border-b border-gray-700">

//               <th className="text-left py-3">
//                 Name
//               </th>

//               <th className="text-left py-3">
//                 Email
//               </th>

//               <th className="text-left py-3">
//                 Joined
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {
//               customerStats
//                 ?.customers
//                 ?.map(
//                   (customer) => (

//                     <tr
//                       key={
//                         customer.id
//                       }
//                       className="border-b border-gray-800"
//                     >

//                       <td className="py-4">
//                         {
//                           customer.name
//                         }
//                       </td>

//                       <td className="py-4">
//                         {
//                           customer.email
//                         }
//                       </td>

//                       <td className="py-4">

//                         {
//                           new Date(
//                             customer.createdAt
//                           )
//                           .toLocaleDateString()
//                         }

//                       </td>

//                     </tr>
//                   )
//                 )
//             }

//           </tbody>

//         </table>

//       </div>

    
//     </div>

//   )
// }

// </div>
// <div className="mt-10">

//   <h2 className="text-2xl font-bold mb-6">

//     Latest Customers

//   </h2>

//   <div className="space-y-4">

//     {
//       latestCustomers.map(
//         (customer) => (

//           <div
//             key={customer.id}
//             className="border rounded-xl p-4"
//           >

//             <h3 className="font-semibold">

//               {customer.name}

//             </h3>

//             <p className="text-gray-500">

//               {customer.email}

//             </p>

//             <p className="text-sm text-gray-400 mt-1">

//               Joined:
//               {" "}
//               {
//                 new Date(
//                   customer.createdAt
//                 ).toLocaleDateString()
//               }

//             </p>

//           </div>

//         )
//       )
//     }

//   </div>

// </div>
// <div className="mt-10">

//   <h2 className="text-2xl font-bold mb-6">

//     Top Customers

//   </h2>

//   <div className="space-y-4">

//     {
//       topCustomers.map(
//         (customer) => (

//           <div
//             key={customer.id}
//             className="border rounded-xl p-4 flex justify-between items-center"
//           >

//             <div>

//               <h3 className="font-semibold">

//                 {customer.name}

//               </h3>

//               <p className="text-gray-500">

//                 {customer.email}

//               </p>

//             </div>

//             <div className="text-right">

//               <p>

//                 Orders:
//                 {" "}
//                 {customer.totalOrders}

//               </p>

//               <p className="font-bold">

//                 ₹{customer.totalSpent}

//               </p>

//             </div>

//           </div>

//         )
//       )
//     }

//   </div>

// </div>
//     </div>
//   )
// }


"use client"

import { useEffect, useState } from "react"
import {
  getProductAnalytics, getCustomerAnalytics, getOrderAnalytics, getRevenueAnalytics,
  getTopSellingProducts, getLowStockProducts, getLatestCustomers, getMonthlyOrdersAnalytics, getTopCustomers
} from "@/services/dashboard.service"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts"
import { useRouter } from "next/navigation"

// ─── helpers ─────────────────────────────────────────────────────────────────
const statusColors = {
  PROCESSING: "#6366f1", PENDING: "#f59e0b", PENDING_PAYMENT: "#f97316",
  SHIPPED: "#8b5cf6", DELIVERED: "#10b981", CANCELLED: "#ef4444",
}
const PIE_COLORS = ["#6366f1","#f59e0b","#f97316","#8b5cf6","#10b981","#ef4444"]

function StatCard({ label, value, sub, icon, accent }) {
  const accents = {
    indigo: "from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 text-indigo-400",
    amber:  "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400",
    emerald:"from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
    violet: "from-violet-500/20 to-violet-500/5 border-violet-500/20 text-violet-400",
    rose:   "from-rose-500/20 to-rose-500/5 border-rose-500/20 text-rose-400",
    blue:   "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400",
  }
  const cls = accents[accent] || accents.indigo
  return (
    <div className={`bg-gradient-to-br ${cls} border rounded-2xl p-5`}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{label}</p>
        <div className={`w-8 h-8 rounded-lg bg-current/10 flex items-center justify-center`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="opacity-70">{icon}</svg>
        </div>
      </div>
      <p className="text-2xl font-black text-white">{value}</p>
      {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div className="mb-5">
      <h2 className="text-base font-bold text-white">{children}</h2>
    </div>
  )
}

const TABS = ["orders","products","customers","revenue"]

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("orders")
  const [customerStats, setCustomerStats] = useState(null)
  const [productStats, setProductStats] = useState(null)
  const [orderStats, setOrderStats] = useState(null)
  const [revenueStats, setRevenueStats] = useState(null)
  const [topProducts, setTopProducts] = useState([])
  const [lowStockProducts, setLowStockProducts] = useState([])
  const [latestCustomers, setLatestCustomers] = useState([])
  const [monthlyOrders, setMonthlyOrders] = useState([])
  const [topCustomers, setTopCustomers] = useState([])

  const fetchProductAnalytics  = async () => { try { const r = await getProductAnalytics();  setProductStats(r.analytics) } catch(e){console.log(e)} }
  const fetchCustomerAnalytics = async () => { try { const r = await getCustomerAnalytics(); setCustomerStats(r) } catch(e){console.log(e)} }
  const fetchOrderAnalytics    = async () => { try { const r = await getOrderAnalytics();    setOrderStats(r.analytics) } catch(e){console.log(e)} }
  const fetchRevenueAnalytics  = async () => { try { const r = await getRevenueAnalytics();  setRevenueStats(r.analytics) } catch(e){console.log(e)} }
  const fetchTopProducts       = async () => { try { const r = await getTopSellingProducts(); setTopProducts(r.products||[]) } catch(e){console.log(e)} }
  const fetchLowStockProducts  = async () => { try { const r = await getLowStockProducts();  setLowStockProducts(r.products||[]) } catch(e){console.log(e)} }
  const fetchLatestCustomers   = async () => { try { const r = await getLatestCustomers();   setLatestCustomers(r.customers||[]) } catch(e){console.log(e)} }
  const fetchMonthlyOrders     = async () => { try { const r = await getMonthlyOrdersAnalytics(); setMonthlyOrders(r.analytics||[]) } catch(e){console.log(e)} }
  const fetchTopCustomers      = async () => { try { const r = await getTopCustomers();      setTopCustomers(r.customers||[]) } catch(e){console.log(e)} }

  useEffect(() => {
    fetchProductAnalytics(); fetchCustomerAnalytics(); fetchOrderAnalytics(); fetchRevenueAnalytics()
    fetchTopProducts(); fetchLowStockProducts(); fetchLatestCustomers(); fetchMonthlyOrders(); fetchTopCustomers()
  }, [])

  // Pie data for order statuses
  const orderPieData = orderStats ? [
    { name: "Pending Payment", value: orderStats.pendingPaymentOrders || 0 },
    { name: "Pending",         value: orderStats.pendingOrders || 0 },
    { name: "Processing",      value: orderStats.processingOrders || 0 },
    { name: "Shipped",         value: orderStats.shippedOrders || 0 },
    { name: "Delivered",       value: orderStats.deliveredOrders || 0 },
    { name: "Cancelled",       value: orderStats.cancelledOrders || 0 },
  ].filter(d => d.value > 0) : []

  // Pie data for product statuses
  const productPieData = productStats ? [
    { name: "Active",       value: productStats.activeProducts || 0 },
    { name: "Draft",        value: productStats.draftProducts || 0 },
    { name: "Archived",     value: productStats.archivedProducts || 0 },
    { name: "Out of Stock", value: productStats.outOfStockProducts || 0 },
  ].filter(d => d.value > 0) : []

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin</p>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 bg-[#111] border border-gray-800 px-3 py-2 rounded-xl">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          Live
        </div>
      </div>

      {/* Top KPI strip — always visible */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { tab:"orders",   label:"Total Orders",   value: orderStats?.totalOrders||0,       accent:"indigo", icon:<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>, sub:"All time" },
          { tab:"products", label:"Total Products",  value: productStats?.totalProducts||0,   accent:"violet", icon:<path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>, sub:"In catalogue" },
          { tab:"customers",label:"Customers",       value: customerStats?.totalCustomers||0, accent:"emerald", icon:<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></>, sub:"Registered users" },
        ].map(k => (
          <button key={k.tab} onClick={() => setActiveTab(k.tab)}
            className={`text-left p-5 rounded-2xl border transition-all ${activeTab === k.tab ? "bg-white text-black border-white" : "bg-[#111] border-gray-800 hover:border-gray-600"}`}
          >
            <p className={`text-xs font-medium uppercase tracking-wider mb-3 ${activeTab === k.tab ? "text-gray-500" : "text-gray-500"}`}>{k.label}</p>
            <p className={`text-3xl font-black ${activeTab === k.tab ? "text-black" : "text-white"}`}>{k.value}</p>
            <p className={`text-xs mt-1 ${activeTab === k.tab ? "text-gray-600" : "text-gray-600"}`}>{k.sub}</p>
          </button>
        ))}
      </div>

      {/* Tab nav */}
      <div className="flex items-center gap-1 mb-8 bg-[#111] border border-gray-800 p-1 rounded-xl w-fit">
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab===t ? "bg-white text-black" : "text-gray-400 hover:text-white"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── ORDERS TAB ─────────────────────────────────────────────── */}
      {activeTab === "orders" && (
        <div className="space-y-8">

          {/* Order status stat cards */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard label="Total Orders"     value={orderStats?.totalOrders||0}          accent="indigo" icon={<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>} />
            <StatCard label="Pending Payment"  value={orderStats?.pendingPaymentOrders||0} accent="amber"  icon={<><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>} />
            <StatCard label="Processing"       value={orderStats?.processingOrders||0}     accent="blue"   icon={<path d="M21 12a9 9 0 1 1-6.219-8.56"/>} />
            <StatCard label="Revenue"          value={`₹${(orderStats?.totalRevenue||0).toLocaleString()}`} accent="emerald" icon={<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 0 0 7H6"/></>} />
            <StatCard label="Pending"          value={orderStats?.pendingOrders||0}        accent="amber"  icon={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>} />
            <StatCard label="Shipped"          value={orderStats?.shippedOrders||0}        accent="violet" icon={<><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>} />
            <StatCard label="Delivered"        value={orderStats?.deliveredOrders||0}      accent="emerald" icon={<path d="M20 6L9 17l-5-5"/>} />
            <StatCard label="Cancelled"        value={orderStats?.cancelledOrders||0}      accent="rose"   icon={<><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>} />
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-2 gap-6">

            {/* Monthly orders bar chart */}
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
              <SectionTitle>Monthly Orders</SectionTitle>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyOrders} margin={{top:0,right:0,left:-20,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                  <XAxis dataKey="month" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                  <Bar dataKey="orders" fill="#6366f1" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Order status pie */}
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
              <SectionTitle>Order Status Breakdown</SectionTitle>
              {orderPieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={orderPieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                      {orderPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                    <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{color:"#9ca3af",fontSize:11}}>{v}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              ) : <div className="h-[220px] flex items-center justify-center text-gray-700 text-sm">No data</div>}
            </div>
          </div>

          {/* Revenue cards */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total Revenue"      value={`₹${(revenueStats?.totalRevenue||0).toLocaleString()}`}   accent="emerald" icon={<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 0 0 7H6"/></>} />
            <StatCard label="Revenue Today"      value={`₹${(revenueStats?.todayRevenue||0).toLocaleString()}`}   accent="blue"    icon={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>} />
            <StatCard label="Revenue This Month" value={`₹${(revenueStats?.monthlyRevenue||0).toLocaleString()}`} accent="violet"  icon={<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>} />
          </div>

          {/* Recent orders table */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60">
              <SectionTitle>Recent Orders</SectionTitle>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800/60">
                    {["Order ID","Customer","Email","Amount","Status","Date"].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orderStats?.recentOrders?.map(order => (
                    <tr key={order.id} onClick={() => router.push(`/admin/orders/${order.id}`)}
                      className="border-b border-gray-800/40 hover:bg-white/5 cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-3.5 text-xs font-mono text-gray-400 max-w-[140px] truncate">{order.id}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-300">{order.user?.name}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-500">{order.user?.email}</td>
                      <td className="px-5 py-3.5 text-xs font-semibold text-white">₹{order.totalAmount?.toLocaleString()}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full border"
                          style={{color: statusColors[order.status]||"#9ca3af", background:`${statusColors[order.status]||"#374151"}18`, borderColor:`${statusColors[order.status]||"#374151"}40`}}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top selling products */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60">
              <SectionTitle>Top Selling Products</SectionTitle>
            </div>
            <div className="divide-y divide-gray-800/40">
              {topProducts.map((p, i) => (
                <div key={p.id} onClick={() => router.push(`/admin/products/${p.id}`)}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors">
                  <span className="text-xs text-gray-700 font-mono w-5 shrink-0">#{i+1}</span>
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                    {p.thumbnail ? <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-gray-700"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M21 15l-5-5L5 21"/></svg></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{p.title}</p>
                    <p className="text-xs text-gray-500">Sold: {p.soldQuantity}</p>
                  </div>
                  <p className="text-sm font-bold text-white shrink-0">₹{p.revenue?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Low stock */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60 flex items-center justify-between">
              <SectionTitle>Low Stock Alert</SectionTitle>
              <span className="text-[10px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">{lowStockProducts.length} items</span>
            </div>
            <div className="divide-y divide-gray-800/40">
              {lowStockProducts.map(p => (
                <div key={p.id} onClick={() => router.push(`/admin/products/${p.id}`)}
                  className="flex items-center justify-between px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors">
                  <div>
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <p className="text-xs text-red-400 mt-0.5 flex items-center gap-1">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                      Stock: {p.stock}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-white">₹{p.price?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ── PRODUCTS TAB ───────────────────────────────────────────── */}
      {activeTab === "products" && (
        <div className="space-y-8">

          <div className="grid grid-cols-5 gap-4">
            <StatCard label="Total"       value={productStats?.totalProducts||0}      accent="indigo" icon={<path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>} />
            <StatCard label="Active"      value={productStats?.activeProducts||0}     accent="emerald" icon={<path d="M20 6L9 17l-5-5"/>} />
            <StatCard label="Draft"       value={productStats?.draftProducts||0}      accent="amber"  icon={<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>} />
            <StatCard label="Archived"    value={productStats?.archivedProducts||0}   accent="violet" icon={<><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></>} />
            <StatCard label="Out of Stock" value={productStats?.outOfStockProducts||0} accent="rose"  icon={<><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>} />
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Product status pie */}
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
              <SectionTitle>Product Status Distribution</SectionTitle>
              {productPieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={productPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                      {productPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                    <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                    <Legend iconType="circle" iconSize={8} formatter={v => <span style={{color:"#9ca3af",fontSize:11}}>{v}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              ) : <div className="h-[240px] flex items-center justify-center text-gray-700 text-sm">No data</div>}
            </div>

            {/* Top products bar */}
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
              <SectionTitle>Top Products by Revenue</SectionTitle>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={topProducts.slice(0,5).map(p=>({name:p.title?.slice(0,12)+"…",revenue:p.revenue||0}))} layout="vertical" margin={{top:0,right:10,left:0,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" horizontal={false} />
                  <XAxis type="number" tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" tick={{fill:"#9ca3af",fontSize:10}} axisLine={false} tickLine={false} width={80} />
                  <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                  <Bar dataKey="revenue" fill="#8b5cf6" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top products list */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60 flex items-center justify-between">
              <SectionTitle>Top Selling Products</SectionTitle>
              <button onClick={() => router.push("/admin/products")} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">View all →</button>
            </div>
            <div className="divide-y divide-gray-800/40">
              {topProducts.map((p, i) => (
                <div key={p.id} onClick={() => router.push(`/admin/products/${p.id}`)}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors">
                  <span className="text-xs text-gray-700 w-5 shrink-0">#{i+1}</span>
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                    {p.thumbnail ? <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-gray-700"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M21 15l-5-5L5 21"/></svg></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{p.title}</p>
                    <p className="text-xs text-gray-500">Sold: {p.soldQuantity}</p>
                  </div>
                  <p className="text-sm font-bold text-white">₹{p.revenue?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Low stock */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60 flex items-center justify-between">
              <SectionTitle>Low Stock Alert</SectionTitle>
              <span className="text-[10px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">{lowStockProducts.length} items</span>
            </div>
            <div className="divide-y divide-gray-800/40">
              {lowStockProducts.map(p => (
                <div key={p.id} onClick={() => router.push(`/admin/products/${p.id}`)}
                  className="flex items-center justify-between px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors">
                  <div>
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <p className="text-xs text-red-400 mt-0.5">Stock: {p.stock}</p>
                  </div>
                  <p className="text-sm font-bold text-white">₹{p.price?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ── CUSTOMERS TAB ──────────────────────────────────────────── */}
      {activeTab === "customers" && (
        <div className="space-y-8">

          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total Customers" value={customerStats?.totalCustomers||0} accent="emerald" icon={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>} />
            <StatCard label="Latest Joined"   value={latestCustomers[0]?.name||"—"}    accent="indigo"  sub={latestCustomers[0]?.email} icon={<><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></>} />
            <StatCard label="Top Spender"     value={topCustomers[0]?.name||"—"}        accent="amber"   sub={topCustomers[0] ? `₹${topCustomers[0].totalSpent?.toLocaleString()}` : ""} icon={<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 0 0 7H6"/></>} />
          </div>

          {/* All customers table */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60 flex items-center justify-between">
              <SectionTitle>All Customers</SectionTitle>
              <button onClick={() => router.push("/admin/customers")} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">View all →</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800/60">
                    {["Name","Email","Joined"].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {customerStats?.customers?.map(c => (
                    <tr key={c.id} onClick={() => router.push(`/admin/customers/${c.id}`)}
                      className="border-b border-gray-800/40 hover:bg-white/5 cursor-pointer transition-colors">
                      <td className="px-5 py-3.5 text-sm font-medium text-white">{c.name}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-400">{c.email}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Latest + Top side by side */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-800/60"><SectionTitle>Latest Customers</SectionTitle></div>
              <div className="divide-y divide-gray-800/40">
                {latestCustomers.map(c => (
                  <div key={c.id} onClick={() => router.push(`/admin/customers/${c.id}`)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/5 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {c.name?.[0]?.toUpperCase()||"?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{c.name}</p>
                      <p className="text-xs text-gray-500 truncate">{c.email}</p>
                    </div>
                    <p className="text-[10px] text-gray-600 shrink-0">{new Date(c.createdAt).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-800/60"><SectionTitle>Top Customers</SectionTitle></div>
              <div className="divide-y divide-gray-800/40">
                {topCustomers.map((c, i) => (
                  <div key={c.id} onClick={() => router.push(`/admin/customers/${c.id}`)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/5 cursor-pointer transition-colors">
                    <span className="text-xs text-gray-700 w-5 shrink-0">#{i+1}</span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {c.name?.[0]?.toUpperCase()||"?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{c.name}</p>
                      <p className="text-xs text-gray-500 truncate">{c.email}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-gray-500">{c.totalOrders} orders</p>
                      <p className="text-xs font-bold text-white">₹{c.totalSpent?.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ── REVENUE TAB ────────────────────────────────────────────── */}
      {activeTab === "revenue" && (
        <div className="space-y-8">

          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total Revenue"      value={`₹${(revenueStats?.totalRevenue||0).toLocaleString()}`}   accent="emerald" icon={<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 0 0 7H6"/></>} />
            <StatCard label="Revenue Today"      value={`₹${(revenueStats?.todayRevenue||0).toLocaleString()}`}   accent="blue"    icon={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>} />
            <StatCard label="Revenue This Month" value={`₹${(revenueStats?.monthlyRevenue||0).toLocaleString()}`} accent="violet"  icon={<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>} />
          </div>

          {/* Monthly orders chart — full width */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
            <SectionTitle>Monthly Order Volume</SectionTitle>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyOrders} margin={{top:0,right:0,left:-10,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="month" tick={{fill:"#6b7280",fontSize:12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:"#6b7280",fontSize:12}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                <Bar dataKey="orders" fill="#10b981" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top products by revenue */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6">
            <SectionTitle>Top Products by Revenue</SectionTitle>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={topProducts.slice(0,6).map(p=>({name:p.title?.slice(0,14)||"—",revenue:p.revenue||0,sold:p.soldQuantity||0}))} margin={{top:0,right:0,left:-10,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"#1a1a1a",border:"1px solid #333",borderRadius:12,color:"#fff"}} />
                <Legend iconType="circle" iconSize={8} formatter={v=><span style={{color:"#9ca3af",fontSize:11}}>{v}</span>} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[4,4,0,0]} name="Revenue (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top customers by spend */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800/60"><SectionTitle>Top Customers by Spend</SectionTitle></div>
            <div className="divide-y divide-gray-800/40">
              {topCustomers.map((c, i) => (
                <div key={c.id} onClick={() => router.push(`/admin/customers/${c.id}`)}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors">
                  <span className="text-xs text-gray-700 w-5">#{i+1}</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {c.name?.[0]?.toUpperCase()||"?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate">{c.email}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-gray-500">{c.totalOrders} orders</p>
                    <p className="text-sm font-bold text-white">₹{c.totalSpent?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
)}