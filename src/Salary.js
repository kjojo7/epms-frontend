import React, { useState, useEffect } from 'react';
import { salaryAPI, employeeAPI } from './api';

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    employeeNumber: '',
    GrossSalary: '',
    TotalDeduction: '',
    month: ''
  });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await salaryAPI.getAll();
      setSalaries(response.data);
    } catch (err) {
      setError('Failed to fetch salary records');
      console.error(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (editingId) {
        await salaryAPI.update(editingId, formData);
        alert('Salary updated successfully!');
        setEditingId(null);
      } else {
        await salaryAPI.create(formData);
        alert('Salary record added successfully!');
      }
      
      setFormData({
        employeeNumber: '',
        GrossSalary: '',
        TotalDeduction: '',
        month: ''
      });
      fetchSalaries();
    } catch (err) {
      setError('Failed to save salary record');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (salary) => {
    setEditingId(salary.salaryId);
    setFormData({
      employeeNumber: salary.employeeNumber,
      GrossSalary: salary.GrossSalary,
      TotalDeduction: salary.TotalDeduction,
      month: salary.month
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await salaryAPI.delete(id);
        fetchSalaries();
        alert('Salary record deleted successfully!');
      } catch (err) {
        setError('Failed to delete salary record');
        console.error(err);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      employeeNumber: '',
      GrossSalary: '',
      TotalDeduction: '',
      month: ''
    });
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {editingId ? 'Edit Salary Record' : 'Add New Salary Record'}
          </h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Employee</label>
              <select
                name="employeeNumber"
                value={formData.employeeNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={editingId !== null}
              >
                <option value="">Select employee</option>
                {employees.map(emp => (
                  <option key={emp.employeeNumber} value={emp.employeeNumber}>
                    {emp.FirstName} {emp.LastName} ({emp.employeeNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Gross Salary (RWF)</label>
                <input
                  type="number"
                  name="GrossSalary"
                  value={formData.GrossSalary}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Total Deduction (RWF)</label>
                <input
                  type="number"
                  name="TotalDeduction"
                  value={formData.TotalDeduction}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Month</label>
              <input
                type="month"
                name="month"
                value={formData.month}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:bg-gray-400"
              >
                {loading ? 'Saving...' : (editingId ? 'Update' : 'Add')} Record
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Salary List Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Salary Records</h2>
          
          <div className="overflow-y-auto max-h-96">
            {salaries.length === 0 ? (
              <p className="text-gray-600">No salary records found</p>
            ) : (
              <table className="w-full text-xs">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-2 py-2 text-left">Employee</th>
                    <th className="px-2 py-2 text-right">Gross</th>
                    <th className="px-2 py-2 text-right">Deduction</th>
                    <th className="px-2 py-2 text-right">Net</th>
                    <th className="px-2 py-2 text-left">Month</th>
                    <th className="px-2 py-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {salaries.map(salary => (
                    <tr key={salary.salaryId} className="border-b hover:bg-gray-50">
                      <td className="px-2 py-2">{salary.FirstName} {salary.LastName}</td>
                      <td className="px-2 py-2 text-right">{salary.GrossSalary?.toLocaleString()}</td>
                      <td className="px-2 py-2 text-right">{salary.TotalDeduction?.toLocaleString()}</td>
                      <td className="px-2 py-2 text-right font-semibold">{salary.NetSalary?.toLocaleString()}</td>
                      <td className="px-2 py-2">{salary.month}</td>
                      <td className="px-2 py-2 text-center">
                        <button
                          onClick={() => handleEdit(salary)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded mr-1 text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(salary.salaryId)}
                          className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Salary;
