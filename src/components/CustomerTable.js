import React, { useState } from 'react';
import { Search } from 'lucide-react';

function CustomerTable({ customers }) {
  const [activePage, setActivePage] = useState(1);

  return (
    <div className="table-section">
      <div className="table-container">
        {/* En-tête du tableau */}
        <div className="table-header">
          <div>
            <h2 className="table-title">All Customers</h2>
            <p className="table-subtitle">Active Members</p>
          </div>
          <div className="table-actions">
            <div className="search-container-small">
              <Search className="search-icon-small" />
              <input
                type="text"
                placeholder="Search"
                className="search-input-small"
              />
            </div>
            <div className="sort-container">
              <span>Short by :</span>
              <select className="sort-select">
                <option>Newest</option>
                <option>Oldest</option>
                <option>A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tableau */}
        <table className="customer-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Company</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Country</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.company}</td>
                <td>{customer.phone}</td>
                <td>{customer.email}</td>
                <td>{customer.country}</td>
                <td>
                  <span className={`status-badge ${customer.status.toLowerCase()}`}>
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <p className="pagination-info">
            Showing data 1 to 8 of <strong>256K</strong> entries
          </p>
          <div className="pagination-buttons">
            <button className="page-btn">&lt;</button>
            <button 
              className={activePage === 1 ? "page-btn active" : "page-btn"}
              onClick={() => setActivePage(1)}
            >
              1
            </button>
            <button 
              className={activePage === 2 ? "page-btn active" : "page-btn"}
              onClick={() => setActivePage(2)}
            >
              2
            </button>
            <button 
              className={activePage === 3 ? "page-btn active" : "page-btn"}
              onClick={() => setActivePage(3)}
            >
              3
            </button>
            <button 
              className={activePage === 4 ? "page-btn active" : "page-btn"}
              onClick={() => setActivePage(4)}
            >
              4
            </button>
            <span className="page-dots">...</span>
            <button className="page-btn">40</button>
            <button className="page-btn">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerTable;