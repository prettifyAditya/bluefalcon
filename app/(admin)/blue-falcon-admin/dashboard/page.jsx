"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useMemo, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLogoutMutation, authAPISlice } from "@/store/slices/authAPISlice";
import { clearAuth } from "@/store/slices/authReducer";
import styles from "./page.module.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const STBG_TEAL = "#1c2f63";
const STBG_ORANGE = "#065e87";
const REPORT_PERIODS = [
  { id: "daily", label: "Monthly · Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "quarterly", label: "Quarterly" },
  { id: "halfYearly", label: "Half-yearly" },
  { id: "yearly", label: "Yearly" },
  { id: "all", label: "All data" },
];

/* ------------------------------------------------------------------ */
/* STATIC DATA – edit these values to change what the dashboard shows  */
/* ------------------------------------------------------------------ */
const STATIC_COUNTS = {
  customers: 128,
  products: 46,
  categories: 9,
  blogs: 14,
  enquiries: 37,
};

// Dates are generated relative to today so the charts are never empty.
const dateDaysAgo = (daysAgo) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const SAMPLE_ADDRESS = {
  OrderShippingAddressFullAddress: "12, Clock Tower Road",
  OrderShippingAddressLocality: "Sardarpura",
  OrderShippingAddressCity: "Jodhpur",
  OrderShippingAddressState: "Rajasthan",
  OrderShippingAddressPinCode: "342001",
};

const STATIC_ORDERS = [
  { id: 1, no: 1014, daysAgo: 0, name: "Aarav Sharma", status: "Pending", pay: "pending", total: 4850, items: [["Marwari Turban", 1, 2850], ["Leather Mojari", 2, 2000]] },
  { id: 2, no: 1013, daysAgo: 1, name: "Neha Rathore", status: "Shipped", pay: "paid", total: 7200, items: [["Bandhani Dupatta", 2, 3600], ["Brass Diya Set", 1, 3600]] },
  { id: 3, no: 1012, daysAgo: 2, name: "Vikram Singh", status: "Delivered", pay: "completed", total: 2150, items: [["Leather Mojari", 1, 1000], ["Block Print Stole", 1, 1150]] },
  { id: 4, no: 1011, daysAgo: 4, name: "Priya Joshi", status: "Delivered", pay: "success", total: 9400, items: [["Marwari Turban", 2, 5700], ["Bandhani Dupatta", 1, 3700]] },
  { id: 5, no: 1010, daysAgo: 6, name: "Rohan Mehta", status: "Cancelled", pay: "failed", total: 1800, items: [["Brass Diya Set", 1, 1800]] },
  { id: 6, no: 1009, daysAgo: 9, name: "Kavita Bishnoi", status: "Delivered", pay: "paid", total: 5300, items: [["Block Print Stole", 3, 3450], ["Leather Mojari", 1, 1850]] },
  { id: 7, no: 1008, daysAgo: 13, name: "Sandeep Purohit", status: "Delivered", pay: "paid", total: 3600, items: [["Bandhani Dupatta", 1, 3600]] },
  { id: 8, no: 1007, daysAgo: 19, name: "Meera Chauhan", status: "Delivered", pay: "paid", total: 6100, items: [["Marwari Turban", 1, 2850], ["Brass Diya Set", 1, 3250]] },
  { id: 9, no: 1006, daysAgo: 27, name: "Arjun Kumawat", status: "Delivered", pay: "completed", total: 2750, items: [["Leather Mojari", 2, 2000], ["Block Print Stole", 1, 750]] },
  { id: 10, no: 1005, daysAgo: 38, name: "Divya Solanki", status: "Delivered", pay: "paid", total: 8900, items: [["Bandhani Dupatta", 2, 7200], ["Leather Mojari", 1, 1700]] },
  { id: 11, no: 1004, daysAgo: 52, name: "Harsh Vyas", status: "Delivered", pay: "paid", total: 4200, items: [["Marwari Turban", 1, 2850], ["Block Print Stole", 1, 1350]] },
  { id: 12, no: 1003, daysAgo: 75, name: "Pooja Parihar", status: "Delivered", pay: "success", total: 3300, items: [["Brass Diya Set", 1, 3300]] },
  { id: 13, no: 1002, daysAgo: 110, name: "Manish Gehlot", status: "Delivered", pay: "paid", total: 5750, items: [["Bandhani Dupatta", 1, 3600], ["Leather Mojari", 2, 2150]] },
  { id: 14, no: 1001, daysAgo: 160, name: "Sunita Deora", status: "Delivered", pay: "paid", total: 2600, items: [["Block Print Stole", 2, 2600]] },
].map((o) => ({
  CustomerOrderListID: o.id,
  OrderNo: o.no,
  OrderDate: dateDaysAgo(o.daysAgo),
  CustomerID: o.id,
  CustomerName: o.name,
  CustomerEmailID: `${o.name.split(" ")[0].toLowerCase()}@example.com`,
  CustomerPhoneNo: `98290${String(10000 + o.id * 137).slice(0, 5)}`,
  OrderStatus: o.status,
  TransactionStatus: o.pay,
  TransactionID: o.pay === "pending" || o.pay === "failed" ? "" : `TXN${900000 + o.id * 311}`,
  PaymentOption: "Online",
  OrderTotalAmount: o.total,
  TotalShippingAmount: 150,
  ...SAMPLE_ADDRESS,
  OrderShippingAddressName: o.name,
  items: o.items.map(([ProductName, ProductQuantity, ProductTotalAmount], i) => ({
    ProductID: ProductName,
    ProductName,
    ProductQuantity,
    ProductTotalAmount,
  })),
}));

const STATIC_ENQUIRIES = [
  { ContactID: 1, FullName: "Rajesh Kumar", EmailID: "rajesh@example.com", PhoneNo: "9829011111", CountryName: "India", EnquiryFor: "Bulk order", EnquiryType: "Product", FormattedDate: "27 Oct 2026", PageName: "/products", Message: "Looking for 50 turbans for a wedding party in December. Please share pricing." },
  { ContactID: 2, FullName: "Emily Carter", EmailID: "emily@example.com", PhoneNo: "+14155550101", CountryName: "United States", EnquiryFor: "Shipping", EnquiryType: "General", FormattedDate: "25 Oct 2026", PageName: "/contact", Message: "Do you ship internationally? What are the delivery timelines to California?" },
  { ContactID: 3, FullName: "Anita Desai", EmailID: "anita@example.com", PhoneNo: "9829022222", CountryName: "India", EnquiryFor: "Custom design", EnquiryType: "Product", FormattedDate: "22 Oct 2026", PageName: "/products/bandhani-dupatta", Message: "Can the Bandhani dupatta be made in a custom colour?" },
  { ContactID: 4, FullName: "Mohit Bhati", EmailID: "mohit@example.com", PhoneNo: "9829033333", CountryName: "India", EnquiryFor: "Collaboration", EnquiryType: "Business", FormattedDate: "19 Oct 2026", PageName: "/", Message: "We run a heritage store in Udaipur and would like to stock your products." },
];

/* ------------------------------------------------------------------ */

const getOrderDateKey = (order) => {
  const dateValue = String(order.OrderDate || "").slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(dateValue) ? dateValue : "";
};

const formatOrderDate = (dateValue) => {
  const dateKey = getOrderDateKey({ OrderDate: dateValue });
  if (!dateKey) return "Date unavailable";
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Icons = {
  Base: ({ style }) => (
    <svg style={style} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L3 14H12V22L22 10H13V2Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const MiniCard = ({ label, value, color, bg, link = "#" }) => (
  <Link href={link} className={styles.statCard}>
    <span className={styles.statIcon} style={{ color, backgroundColor: bg }}>
      <Icons.Base />
    </span>
    <span className={styles.statValue}>{value?.toLocaleString?.() ?? value ?? 0}</span>
    <span className={styles.statLabel}>{label}</span>
    <span className={styles.statArrow} aria-hidden="true">↗</span>
  </Link>
);

const inr = (n, digits = 2) =>
  `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: digits })}`;

export default function Dashboard() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();

  const [selectedUser, setSelectedUser] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [reportPeriod, setReportPeriod] = useState("daily");
  const [expandedOrderDetails, setExpandedOrderDetails] = useState(null);

  const orders = STATIC_ORDERS;

  useEffect(() => {
    if (!isPopupOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsPopupOpen(false);
        setSelectedUser(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPopupOpen]);

  const orderStats = useMemo(() => {
    const paidOrders = orders.filter((order) =>
      ["paid", "success", "completed"].includes(String(order.TransactionStatus || "").toLowerCase()),
    );
    return {
      total: orders.length,
      revenue: orders.reduce((sum, order) => sum + Number(order.OrderTotalAmount || 0), 0),
      paid: paidOrders.length,
      customers: STATIC_COUNTS.customers,
      products: STATIC_COUNTS.products,
    };
  }, [orders]);

  const recentOrders = useMemo(
    () => [...orders]
      .sort((a, b) => {
        const dateComparison = getOrderDateKey(b).localeCompare(getOrderDateKey(a));
        return dateComparison || Number(b.OrderNo || 0) - Number(a.OrderNo || 0);
      })
      .slice(0, 8),
    [orders],
  );

  const bestSellers = useMemo(() => {
    const productSales = new Map();
    orders.forEach((order) => {
      if (String(order.OrderStatus || "").toLowerCase() === "cancelled") return;
      (order.items || []).forEach((item) => {
        const id = String(item.ProductID ?? item.ProductName ?? "").trim();
        if (!id) return;
        const current = productSales.get(id) || { id, name: item.ProductName, quantity: 0, sales: 0 };
        current.quantity += Number(item.ProductQuantity || 0);
        current.sales += Number(item.ProductTotalAmount || 0);
        productSales.set(id, current);
      });
    });
    return [...productSales.values()]
      .sort((a, b) => b.quantity - a.quantity || b.sales - a.sales)
      .slice(0, 5);
  }, [orders]);

  const orderReport = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const buckets = new Map();
    let labels = [];
    const toLocalDateKey = (date) =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    if (reportPeriod === "daily") {
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      labels = Array.from({ length: daysInMonth }, (_, index) => String(index + 1));
      labels.forEach((label) => buckets.set(
        `${year}-${String(month + 1).padStart(2, "0")}-${label.padStart(2, "0")}`,
        0,
      ));
      orders.forEach((order) => {
        const dateKey = getOrderDateKey(order);
        if (dateKey.startsWith(`${year}-${String(month + 1).padStart(2, "0")}-`)) {
          buckets.set(dateKey, (buckets.get(dateKey) || 0) + 1);
        }
      });
    } else if (reportPeriod === "weekly") {
      labels = Array.from({ length: 12 }, (_, index) => `Week ${index + 1}`);
      const startOfCurrentWeek = new Date(year, month, now.getDate());
      startOfCurrentWeek.setDate(startOfCurrentWeek.getDate() - ((startOfCurrentWeek.getDay() + 6) % 7));
      startOfCurrentWeek.setHours(0, 0, 0, 0);
      const weekStarts = labels.map((_, index) => {
        const start = new Date(startOfCurrentWeek);
        start.setDate(start.getDate() - ((11 - index) * 7));
        return start;
      });
      weekStarts.forEach((start) => buckets.set(toLocalDateKey(start), 0));
      orders.forEach((order) => {
        const dateKey = getOrderDateKey(order);
        if (!dateKey) return;
        const date = new Date(`${dateKey}T00:00:00`);
        const index = weekStarts.findIndex((start, weekIndex) => {
          const end = new Date(weekStarts[weekIndex + 1] || start);
          if (weekIndex === 11) end.setDate(end.getDate() + 7);
          return date >= start && date < end;
        });
        if (index >= 0) {
          const key = toLocalDateKey(weekStarts[index]);
          buckets.set(key, buckets.get(key) + 1);
        }
      });
    } else if (reportPeriod === "quarterly") {
      labels = ["Q1", "Q2", "Q3", "Q4"];
      labels.forEach((label) => buckets.set(label, 0));
      orders.forEach((order) => {
        const dateKey = getOrderDateKey(order);
        if (!dateKey || Number(dateKey.slice(0, 4)) !== year) return;
        const quarter = `Q${Math.floor((Number(dateKey.slice(5, 7)) - 1) / 3) + 1}`;
        buckets.set(quarter, buckets.get(quarter) + 1);
      });
    } else if (reportPeriod === "halfYearly") {
      labels = ["First half", "Second half"];
      labels.forEach((label) => buckets.set(label, 0));
      orders.forEach((order) => {
        const dateKey = getOrderDateKey(order);
        if (!dateKey || Number(dateKey.slice(0, 4)) !== year) return;
        const half = Number(dateKey.slice(5, 7)) <= 6 ? "First half" : "Second half";
        buckets.set(half, buckets.get(half) + 1);
      });
    } else if (reportPeriod === "yearly") {
      const availableYears = orders.map((o) => getOrderDateKey(o).slice(0, 4)).filter(Boolean).sort();
      const firstYear = Math.max(Number(availableYears[0] || year), year - 9);
      const years = Array.from({ length: Math.max(1, year - firstYear + 1) }, (_, i) => String(firstYear + i));
      labels = years;
      years.forEach((value) => buckets.set(value, 0));
      orders.forEach((order) => {
        const orderYear = getOrderDateKey(order).slice(0, 4);
        if (buckets.has(orderYear)) buckets.set(orderYear, buckets.get(orderYear) + 1);
      });
    } else {
      const availableMonths = orders.map((o) => getOrderDateKey(o).slice(0, 7)).filter(Boolean).sort();
      const firstMonth = availableMonths[0] || `${year}-${String(month + 1).padStart(2, "0")}`;
      const [firstYearNumber, firstMonthNumber] = firstMonth.split("-").map(Number);
      const months = [];
      const monthCursor = new Date(firstYearNumber, firstMonthNumber - 1, 1);
      const lastMonth = new Date(year, month, 1);
      while (monthCursor <= lastMonth) {
        months.push(`${monthCursor.getFullYear()}-${String(monthCursor.getMonth() + 1).padStart(2, "0")}`);
        monthCursor.setMonth(monthCursor.getMonth() + 1);
      }
      labels = months.map((value) => {
        const [monthYear, monthNumber] = value.split("-").map(Number);
        return new Date(monthYear, monthNumber - 1, 1).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      });
      months.forEach((value) => buckets.set(value, 0));
      orders.forEach((order) => {
        const orderMonth = getOrderDateKey(order).slice(0, 7);
        if (buckets.has(orderMonth)) buckets.set(orderMonth, buckets.get(orderMonth) + 1);
      });
    }

    return {
      labels,
      values: [...buckets.values()],
      total: [...buckets.values()].reduce((sum, count) => sum + count, 0),
    };
  }, [orders, reportPeriod]);

  const handleLogout = async () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (!confirmed) return;
    try {
      await logout().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch(clearAuth());
      dispatch(authAPISlice.util.resetApiState());
      router.push("/blue-falcon-admin/login");
    }
  };

  const allStats = [
    { label: "Categories", value: STATIC_COUNTS.categories, color: STBG_ORANGE, bg: "#FFF3E0", link: "/blue-falcon-admin/manage-category" },
    { label: "Total Products", value: orderStats.products, color: STBG_TEAL, bg: "#E0F2F2", link: "/blue-falcon-admin/manage-product" },
    { label: "Total Blogs", value: STATIC_COUNTS.blogs, color: STBG_TEAL, bg: "#E0F2F2", link: "/blue-falcon-admin/manage-blog" },
    { label: "Enquiries", value: STATIC_COUNTS.enquiries, color: STBG_ORANGE, bg: "#FFF3E0", link: "/blue-falcon-admin/manage-visitor-enquiry" },
  ];

  const commerceStats = [
    { label: "Total Customers", value: orderStats.customers, color: STBG_ORANGE, bg: "#FFF3E0", link: "/blue-falcon-admin/manage-customer" },
    { label: "Total Orders", value: orderStats.total, color: STBG_TEAL, bg: "#E0F2F2", link: "/blue-falcon-admin/manage-customer-order" },
    { label: "Total Order Value", value: `₹${orderStats.revenue.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: STBG_ORANGE, bg: "#FFF3E0", link: "/blue-falcon-admin/manage-customer-order" },
    { label: "Paid Orders", value: orderStats.paid, color: STBG_TEAL, bg: "#E0F2F2", link: "/blue-falcon-admin/manage-customer-order?Payment=paid" },
  ];

  const orderChartData = {
    labels: orderReport.labels,
    datasets: [{
      label: "Orders",
      data: orderReport.values,
      borderColor: STBG_TEAL,
      backgroundColor: "rgba(28, 47, 99, 0.08)",
      tension: 0.35,
      fill: true,
      borderWidth: 2,
      pointRadius: orderReport.labels.length > 35 ? 0 : 2,
    }],
  };

  const closeModal = () => {
    setIsPopupOpen(false);
    setSelectedUser(null);
  };

  return (
    <main className={styles.dashboard}>
      <section className={styles.welcome}>
        <div className={styles.welcomeContent}>
          <span className={styles.welcomeEyebrow}>Blue Falcon ADMIN</span>
          <h1 className={styles.welcomeTitle}>Welcome to the Blue Falcon Admin Dashboard</h1>
          <p className={styles.welcomeText}>
            Manage your website content, team, and visitor enquiries from one place.
          </p>
          <div className={styles.welcomeActions}>
            <Link href="/" target="_blank" rel="noreferrer" className={styles.websiteButton}>
              View Website
            </Link>
            <button type="button" onClick={handleLogout} className={styles.logoutButton}>Logout</button>
          </div>
        </div>
        <div className={styles.welcomeArtwork}>
          <img
            src="/OnlineImages/assets/man-with-laptop-light.png"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
            alt="Illustration"
          />
        </div>
      </section>

      <section className={styles.statsGrid} aria-label="Store summary">
        {commerceStats.map((stat) => <MiniCard key={stat.label} {...stat} />)}
      </section>

      <section className={styles.insightsGrid} aria-label="Order insights">
        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.panelEyebrow}>ORDER OVERVIEW · {new Date().getFullYear()}</span>
              <h2 className={styles.panelTitle}>Order Report</h2>
            </div>
            <div className={styles.totalEnquiries}>
              <span>{orderReport.total.toLocaleString()}</span>
              <small>Orders in view</small>
            </div>
          </div>
          <div className={styles.reportControls} role="group" aria-label="Order report period">
            {REPORT_PERIODS.map((period) => (
              <button
                key={period.id}
                type="button"
                className={`${styles.reportPeriod} ${reportPeriod === period.id ? styles.reportPeriodActive : ""}`}
                aria-pressed={reportPeriod === period.id}
                onClick={() => setReportPeriod(period.id)}
              >
                {period.label}
              </button>
            ))}
          </div>
          <div className={styles.chartWrap}>
            <Line
              data={orderChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false }, ticks: { color: "#94a3b8", maxTicksLimit: 14, autoSkip: true } },
                  y: { grid: { color: "#edf1f6", borderDash: [5, 5] }, beginAtZero: true, ticks: { color: "#94a3b8", precision: 0 } },
                },
              }}
            />
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.panelEyebrow}>LATEST ACTIVITY</span>
              <h2 className={styles.panelTitle}>Recent Orders</h2>
            </div>
            <Link href="/blue-falcon-admin/manage-customer-order" className={styles.viewAll}>
              View all <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.enquiryList}>
            {recentOrders.map((order) => {
              const isOpen = expandedOrderDetails === order.CustomerOrderListID;
              return (
                <div key={order.CustomerOrderListID} className={styles.orderActivity}>
                  <button
                    type="button"
                    className={styles.orderActivityButton}
                    aria-expanded={isOpen}
                    aria-controls={`dashboard-order-${order.CustomerOrderListID}`}
                    onClick={() => setExpandedOrderDetails(isOpen ? null : order.CustomerOrderListID)}
                  >
                    <span className={styles.orderActivityIdentity}>
                      <strong>Order #{order.OrderNo}</strong>
                      <span>{order.CustomerName}</span>
                      <small>{formatOrderDate(order.OrderDate)}</small>
                    </span>
                    <span className={styles.orderActivityAmount}>
                      <strong>{inr(order.OrderTotalAmount)}</strong>
                      <span>{order.OrderStatus || "Pending"}</span>
                    </span>
                    <span className={styles.orderActivityChevron} aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className={styles.orderDetails} id={`dashboard-order-${order.CustomerOrderListID}`}>
                      <div className={styles.orderDetailsCustomer}>
                        <strong>{order.CustomerName}</strong>
                        <span>{order.CustomerEmailID}</span>
                        <span>{order.CustomerPhoneNo}</span>
                      </div>
                      <div className={styles.orderDetailsProducts}>
                        <strong>Products</strong>
                        {order.items.map((item, index) => (
                          <div className={styles.orderDetailsProduct} key={`${item.ProductID}-${index}`}>
                            <span>{item.ProductName} × {item.ProductQuantity}</span>
                            <strong>{inr(item.ProductTotalAmount)}</strong>
                          </div>
                        ))}
                      </div>
                      <div className={styles.orderDetailsMeta}>
                        <span>Payment: <strong>{order.PaymentOption}</strong></span>
                        <span>Payment status: <strong>{order.TransactionStatus}</strong></span>
                        <span>Transaction ID: <strong>{order.TransactionID || "-"}</strong></span>
                        <span>Shipping: <strong>{inr(order.TotalShippingAmount)}</strong></span>
                      </div>
                      <div className={styles.orderDetailsAddress}>
                        <strong>Shipping address</strong>
                        <span>{order.OrderShippingAddressName}</span>
                        <span>{[
                          order.OrderShippingAddressFullAddress,
                          order.OrderShippingAddressLocality,
                          order.OrderShippingAddressCity,
                          order.OrderShippingAddressState,
                          order.OrderShippingAddressPinCode,
                        ].filter(Boolean).join(", ")}</span>
                      </div>
                      <Link href="/blue-falcon-admin/manage-customer-order" className={styles.orderDetailsLink}>
                        Manage order
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.statsGrid} aria-label="Content summary">
        {allStats.map((stat) => <MiniCard key={stat.label} {...stat} />)}
      </section>

      <section className={styles.insightsGrid} aria-label="Sales and enquiry insights">
        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.panelEyebrow}>TOP PRODUCTS</span>
              <h2 className={styles.panelTitle}>Bestselling Products</h2>
            </div>
            <Link href="/blue-falcon-admin/manage-product" className={styles.viewAll}>
              Products <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.enquiryList}>
            {bestSellers.map((product, index) => (
              <div key={product.id} className={styles.bestSellerItem}>
                <span className={styles.bestSellerRank}>{index + 1}</span>
                <div className={styles.bestSellerInfo}>
                  <strong>{product.name}</strong>
                  <span>{product.quantity.toLocaleString()} sold</span>
                </div>
                <strong className={styles.bestSellerRevenue}>{inr(product.sales)}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.panelEyebrow}>LATEST ACTIVITY</span>
              <h2 className={styles.panelTitle}>Recent Enquiries</h2>
            </div>
            <Link href="/blue-falcon-admin/manage-visitor-enquiry" className={styles.viewAll}>
              View all <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.enquiryList}>
            {STATIC_ENQUIRIES.map((item) => (
              <div key={item.ContactID} className={styles.enquiryItem}>
                <div className={styles.enquiryIdentity}>
                  <div className={styles.avatar}>
                    {item.FullName.split(" ").map((name) => name[0]).join("").substring(0, 2).toUpperCase()}
                  </div>
                  <div className={styles.enquiryInfo}>
                    <div className={styles.enquiryName}>{item.FullName}</div>
                    <div className={styles.enquiryMeta}>
                      <span className={styles.enquiryType}>{item.EnquiryType}</span>
                      <span>{item.FormattedDate}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { setSelectedUser(item); setIsPopupOpen(true); }}
                  className={styles.viewButton}
                  aria-label={`View enquiry from ${item.FullName}`}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isPopupOpen && selectedUser && (
        <div className={styles.modalOverlay} onClick={closeModal} role="presentation">
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeading}>
              <div>
                <span className={styles.panelEyebrow}>VISITOR ENQUIRY</span>
                <h2 className={styles.modalTitle} id="enquiry-modal-title">Enquiry Details</h2>
              </div>
              <button type="button" className={styles.closeButton} aria-label="Close enquiry details" onClick={closeModal}>×</button>
            </div>
            <div className={styles.detailsGrid}>
              {[
                ["FULL NAME", selectedUser.FullName],
                ["EMAIL ADDRESS", selectedUser.EmailID],
                ["PHONE NUMBER", selectedUser.PhoneNo],
                ["COUNTRY", selectedUser.CountryName],
                ["ENQUIRY FOR", selectedUser.EnquiryFor],
                ["TYPE", selectedUser.EnquiryType],
                ["POSTED DATE", selectedUser.FormattedDate],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className={styles.detailLabel}>{label}</p>
                  <p className={styles.detailValue}>{value || "N/A"}</p>
                </div>
              ))}
              <div className={styles.wideDetail}>
                <p className={styles.detailLabel}>PAGE URL</p>
                <p className={styles.detailValue}>{selectedUser.PageName || "/"}</p>
              </div>
              <div className={`${styles.wideDetail} ${styles.messageDetail}`}>
                <p className={styles.detailLabel}>MESSAGE</p>
                <div className={styles.messageBody}>{selectedUser.Message || "No message provided."}</div>
              </div>
            </div>
            <button type="button" className={styles.modalDone} onClick={closeModal}>Close</button>
          </section>
        </div>
      )}
    </main>
  );
}