
import React from "react";
import "./CoreDashboard.css";

const stats = [
  {
    title: "Total Production",
    value: "2,350",
    unit: "Units",
    icon: "🏭",
    change: "+12% this month",
  },
  {
    title: "Pending Orders",
    value: "15",
    unit: "Orders",
    icon: "📦",
    change: "5 need attention",
  },
  {
    title: "Raw Materials",
    value: "8",
    unit: "Low Stock Items",
    icon: "🧱",
    change: "Check inventory",
  },
  {
    title: "Total Inventory",
    value: "1,250",
    unit: "Products",
    icon: "📊",
    change: "Stock available",
  },
];

const orders = [
  {
    id: "SO-1001",
    customer: "Ali Traders",
    product: "Plastic Bottles",
    quantity: "500",
    status: "Completed",
  },
  {
    id: "SO-1002",
    customer: "Hassan Store",
    product: "Plastic Sheets",
    quantity: "300",
    status: "Pending",
  },
  {
    id: "SO-1003",
    customer: "City Plastics",
    product: "Plastic Containers",
    quantity: "200",
    status: "Processing",
  },
  {
    id: "SO-1004",
    customer: "New Star Traders",
    product: "Plastic Pipes",
    quantity: "150",
    status: "Completed",
  },
];

const materials = [
  { name: "Plastic Granules", stock: "20 kg", level: "Low" },
  { name: "Color Pigment", stock: "15 kg", level: "Low" },
  { name: "PVC Material", stock: "120 kg", level: "Available" },
  { name: "Polyethylene", stock: "80 kg", level: "Available" },
];

const production = [
  { day: "Mon", height: 55 },
  { day: "Tue", height: 75 },
  { day: "Wed", height: 45 },
  { day: "Thu", height: 90 },
  { day: "Fri", height: 65 },
  { day: "Sat", height: 80 },
  { day: "Sun", height: 50 },
];

function CoreDashboard() {
  return (
    <div className="core-dashboard">

      {/* Dashboard Heading */}
      <header className="core-header">
        <div className="core-heading">
          <h1>Core Operations Dashboard</h1>
          <p>
            Welcome back! Here's what's happening in your factory.
          </p>
        </div>

        
      </header>

      {/* Statistics Cards */}
      <section className="core-stats-grid">
        {stats.map((item) => (
          <div className="core-stat-card" key={item.title}>
            <div className="core-stat-top">
              <span className="core-stat-icon">{item.icon}</span>
            </div>

            <p>{item.title}</p>

            <h2>
              {item.value}
              <small>{item.unit}</small>
            </h2>

            <span className="core-stat-change">
              {item.change}
            </span>
          </div>
        ))}
      </section>

      {/* Charts and Inventory */}
      <section className="core-dashboard-grid">

        <div className="core-card production-card" id="production">
          <div className="core-card-heading">
            <div>
              <h3>Production Overview</h3>
              <p>Weekly production performance</p>
            </div>
            <span className="core-chart-tag">This Week</span>
          </div>

          <div className="core-bar-chart">
            {production.map((item) => (
              <div className="core-bar-column" key={item.day}>
                <span className="core-bar-value">
                  {item.height * 25}
                </span>

                <div className="core-bar-track">
                  <div
                    className="core-bar"
                    style={{ height: `${item.height}%` }}
                  />
                </div>

                <small>{item.day}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="core-card" id="inventory">
          <div className="core-card-heading">
            <div>
              <h3>Inventory Status</h3>
              <p>Current stock information</p>
            </div>
          </div>

          <div className="core-inventory-summary">
            <div>
              <strong>1,250</strong>
              <small>Total Products</small>
            </div>

            <div>
              <strong className="core-low-number">08</strong>
              <small>Low Stock</small>
            </div>
          </div>

          <div className="core-stock-progress">
            <div className="core-progress-label">
              <span>Available Stock</span>
              <strong>75%</strong>
            </div>

            <div className="core-progress-track">
              <div className="core-progress-fill" />
            </div>
          </div>
        </div>

      </section>

      {/* Recent Orders and Raw Materials */}
      <section className="core-dashboard-grid core-bottom-grid">

        <div className="core-card" id="sales">
          <div className="core-card-heading">
            <div>
              <h3>Recent Sales Orders</h3>
              <p>Latest customer orders</p>
            </div>
            <a href="#sales">View All →</a>
          </div>

          <div className="core-table-wrapper">
            <table className="core-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td>{order.quantity}</td>
                    <td>
                      <span
                        className={`core-status ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="core-card" id="raw-materials">
          <div className="core-card-heading">
            <div>
              <h3>Raw Material Status</h3>
              <p>Material availability</p>
            </div>
          </div>

          <div className="core-material-list">
            {materials.map((material) => (
              <div className="core-material-item" key={material.name}>
                <div>
                  <strong>{material.name}</strong>
                  <small>{material.stock}</small>
                </div>

                <span
                  className={`core-status ${
                    material.level === "Low" ? "pending" : "completed"
                  }`}
                >
                  {material.level}
                </span>
              </div>
            ))}
          </div>
        </div>

      </section>

      <footer className="core-footer">
        © 2026 AS Plastic ERP. All Rights Reserved.
      </footer>

    </div>
  );
}

export default CoreDashboard;
