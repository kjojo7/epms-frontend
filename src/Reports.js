import React, { useState, useEffect } from 'react';
import { reportAPI } from './api';

const Reports = () => {
  const [reportData, setReportData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      const response = await reportAPI.getAllReports();
      setReportData(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch report data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMonthlyReport = async () => {
    if (!selectedMonth) {
      setError('Please select a month');
      return;
    }
    try {
      setLoading(true);
      const response = await reportAPI.getMonthlyReport(selectedMonth);
      setMonthlyData(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch monthly report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Get unique months from report data
  const uniqueMonths = [...new Set(reportData.map(item => item.month))].sort().reverse();

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Payroll Reports</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Monthly Report Filter */}
        <div className="mb-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Payroll Report</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-2">Select Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select Month --</option>
                {uniqueMonths.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
            <button
              onClick={handleMonthlyReport}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 disabled:bg-gray-400"
            >
              {loading ? 'Loading...' : 'Generate Report'}
            </button>
            <button
              onClick={handlePrint}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              Print
            </button>
          </div>
        </div>

        {/* Monthly Report Display */}
        {monthlyData.length > 0 && (
          <div className="overflow-x-auto mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Payroll Report - {selectedMonth}
            </h3>
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left">First Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Last Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Position</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Department</th>
                  <th className="border border-gray-300 px-4 py-2 text-right">Net Salary (RWF)</th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((emp, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">{emp.FirstName}</td>
                    <td className="border border-gray-300 px-4 py-2">{emp.LastName}</td>
                    <td className="border border-gray-300 px-4 py-2">{emp.Position}</td>
                    <td className="border border-gray-300 px-4 py-2">{emp.DepartmentName}</td>
                    <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                      {emp.NetSalary?.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* All Salary Data Report */}
        <div className="overflow-x-auto">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Complete Salary History</h3>
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border border-gray-300 px-3 py-2 text-left">Employee #</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Name</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Position</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Department</th>
                <th className="border border-gray-300 px-3 py-2 text-right">Gross (RWF)</th>
                <th className="border border-gray-300 px-3 py-2 text-right">Deduction (RWF)</th>
                <th className="border border-gray-300 px-3 py-2 text-right">Net (RWF)</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Month</th>
              </tr>
            </thead>
            <tbody>
              {reportData.length === 0 ? (
                <tr>
                  <td colSpan="8" className="border border-gray-300 px-3 py-2 text-center text-gray-600">
                    No salary records found
                  </td>
                </tr>
              ) : (
                reportData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-3 py-2">{item.employeeNumber}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.FirstName} {item.LastName}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.Position}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.DepartmentName}</td>
                    <td className="border border-gray-300 px-3 py-2 text-right">{item.GrossSalary?.toLocaleString()}</td>
                    <td className="border border-gray-300 px-3 py-2 text-right">{item.TotalDeduction?.toLocaleString()}</td>
                    <td className="border border-gray-300 px-3 py-2 text-right font-semibold">{item.NetSalary?.toLocaleString()}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.month}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body { margin: 0; padding: 0; }
          .p-6 { padding: 0; }
          .bg-white { background: white; }
          .shadow-md { box-shadow: none; }
          .mb-6 { margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #333; padding: 8px; }
          .text-right { text-align: right; }
          .font-semibold { font-weight: bold; }
          button { display: none; }
        }
      `}</style>
    </div>
  );
};

export default Reports;
