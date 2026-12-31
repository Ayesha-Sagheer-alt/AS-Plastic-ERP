

import { useMemo, useState } from "react";
import "./SalesOrders.css";

const initialOrders = [
  {
    id: "SO-0001",
    customer: "ABC Traders",
    date: "2026-11-29",
    items: 3,
    total: 125000,
    status: "Confirmed",
  },
  {
    id: "SO-0002",
    customer: "Malik Electronics",
    date: "2026-11-28",
    items: 2,
    total: 75000,
    status: "Pending",
  },
  {
    id: "SO-0003",
    customer: "City Electric Store",
    date: "2026-11-27",
    items: 4,
    total: 210000,
    status: "Delivered",
  },
  {
    id: "SO-0004",
    customer: "Hassan Traders",
    date: "2026-11-26",
    items: 1,
    total: 50000,
    status: "In Production",
  },
  {
    id: "SO-0005",
    customer: "New Star Electronics",
    date: "2026-11-25",
    items: 2,
    total: 95000,
    status: "Cancelled",
  },
];

function SalesOrders() {
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || order.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, status]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-PK").format(amount);

  const statusClass = (value) =>
    value.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="sales-page">

      {/* Page Heading */}
      <div className="sales-heading">
        <div>
          <h1>Sales Orders</h1>
          <p>
            Manage and track all customer orders in one place.
          </p>
        </div>

        <button
          className="sales-create-btn"
          onClick={() =>
            alert("Next step: Create Sales Order form")
          }
        >
          + Create Sales Order
        </button>
      </div>

      {/* Statistics */}
      <section className="sales-stats-grid">

        <div className="sales-stat-card">
          <span className="sales-stat-icon blue">▣</span>
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="sales-stat-card">
          <span className="sales-stat-icon orange">◷</span>
          <div>
            <p>Pending Orders</p>
            <h2>
              {orders.filter(
                (o) => o.status === "Pending"
              ).length}
            </h2>
          </div>
        </div>

        <div className="sales-stat-card">
          <span className="sales-stat-icon purple">⚙</span>
          <div>
            <p>In Production</p>
            <h2>
              {orders.filter(
                (o) => o.status === "In Production"
              ).length}
            </h2>
          </div>
        </div>

        <div className="sales-stat-card">
          <span className="sales-stat-icon green">✓</span>
          <div>
            <p>Delivered Orders</p>
            <h2>
              {orders.filter(
                (o) => o.status === "Delivered"
              ).length}
            </h2>
          </div>
        </div>

      </section>

      {/* Orders Panel */}
      <section className="sales-orders-panel">

        <div className="sales-panel-heading">
          <div>
            <h2>All Sales Orders</h2>
            <p>
              View, search and manage customer orders.
            </p>
          </div>

          <span className="sales-order-count">
            {filteredOrders.length} Orders
          </span>
        </div>

        {/* Search and Filter */}
        <div className="sales-filter-bar">

          <input
            type="search"
            placeholder="Search by order ID or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In Production">In Production</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        {/* Orders Table */}
        <div className="sales-table-wrapper">

          <table className="sales-orders-table">

            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>ORDER DATE</th>
                <th>ITEMS</th>
                <th>TOTAL AMOUNT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>

                  <td className="sales-order-id">
                    {order.id}
                  </td>

                  <td className="sales-customer-name">
                    {order.customer}
                  </td>

                  <td>{order.date}</td>

                  <td>{order.items}</td>

                  <td className="sales-amount">
                    PKR {formatCurrency(order.total)}
                  </td>

                  <td>
                    <span
                      className={`sales-status ${statusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="sales-view-btn"
                      onClick={() => setSelectedOrder(order)}
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

          {filteredOrders.length === 0 && (
            <div className="sales-empty-state">
              No sales orders found.
            </div>
          )}

        </div>

      </section>

      {/* Order Details Modal */}
      {selectedOrder && (

        <div
          className="sales-modal-backdrop"
          onClick={() => setSelectedOrder(null)}
        >

          <div
            className="sales-order-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>Order Details</h2>

            <p>
              <strong>Order ID:</strong> {selectedOrder.id}
            </p>

            <p>
              <strong>Customer:</strong> {selectedOrder.customer}
            </p>

            <p>
              <strong>Date:</strong> {selectedOrder.date}
            </p>

            <p>
              <strong>Items:</strong> {selectedOrder.items}
            </p>

            <p>
              <strong>Total:</strong> PKR{" "}
              {formatCurrency(selectedOrder.total)}
            </p>

            <p>
              <strong>Status:</strong> {selectedOrder.status}
            </p>

            <button
              className="sales-create-btn"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default SalesOrders;
