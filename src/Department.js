import React, { useState, useEffect } from 'react';
import { departmentAPI } from './api';

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    DepartmentCode: '',
    DepartmentName: '',
    GrossSalary: '',
    TotalDeduction: ''
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await departmentAPI.getAll();
      setDepartments(response.data);
    } catch (err) {
      setError('Failed to fetch departments');
      console.error(err);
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
      await departmentAPI.create(formData);
      setFormData({
        DepartmentCode: '',
        DepartmentName: '',
        GrossSalary: '',
        TotalDeduction: ''
      });
      fetchDepartments();
      alert('Department added successfully!');
    } catch (err) {
      setError('Failed to add department');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Department</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Department Code</label>
              <input
                type="text"
                name="DepartmentCode"
                value={formData.DepartmentCode}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="CW, ST, MC, ADMS"
                required
                maxLength="10"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Department Name</label>
              <input
                type="text"
                name="DepartmentName"
                value={formData.DepartmentName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Department name"
                required
              />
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
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:bg-gray-400"
            >
              {loading ? 'Adding...' : 'Add Department'}
            </button>
          </form>
        </div>

        {/* Department List Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Department List</h2>
          
          <div className="overflow-y-auto max-h-96">
            {departments.length === 0 ? (
              <p className="text-gray-600">No departments found</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 text-left">Code</th>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-right">Gross Salary</th>
                    <th className="px-4 py-2 text-right">Deduction</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map(dept => (
                    <tr key={dept.DepartmentCode} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-semibold">{dept.DepartmentCode}</td>
                      <td className="px-4 py-2">{dept.DepartmentName}</td>
                      <td className="px-4 py-2 text-right">{dept.GrossSalary?.toLocaleString()} RWF</td>
                      <td className="px-4 py-2 text-right">{dept.TotalDeduction?.toLocaleString()} RWF</td>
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

export default Department;
