import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Categories = () => {
  const [categoryName, setCategoryName] = useState('');
  const [categoryDescription, setCategoryDescription] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editCategory, setEditCategory] = useState(null);

  // Fetch categories
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3000/api/category', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('pos-token')}`,
          'Content-Type': 'application/json',
        },
      });
      setCategories(response.data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle Add/Edit Category
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let response;

      if (editCategory) {
        // Edit category
        response = await axios.put(
          `http://localhost:3000/api/category/${editCategory}`,
          { categoryName, categoryDescription },
          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('pos-token')}`,
              'Content-Type': 'application/json',
            },
          }
        );
      } else {
        // Add new category
        response = await axios.post(
          `http://localhost:3000/api/category/add`,
          { categoryName, categoryDescription },
          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('pos-token')}`,
              'Content-Type': 'application/json',
            },
          }
        );
      }

      if (response.data.success) {
        alert(editCategory ? 'Category updated successfully' : 'Category added successfully');
        setCategoryName('');
        setCategoryDescription('');
        setEditCategory(null);
        fetchCategories();
      } else {
        console.log(response.data.error);
        alert('Error submitting category');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong!');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Category
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this category?');
    if (confirmDelete) {
      try {
        const response = await axios.delete(`http://localhost:3000/api/category/${id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('pos-token')}`,
            'Content-Type': 'application/json',
          },
        });
        if (response.data.success) {
          alert('Category deleted successfully');
          fetchCategories();
        } else {
          console.log(response.data.error);
          alert('Error deleting category');
        }
      } catch (error) {
        console.error('Error deleting category:', error);
        alert('Something went wrong!');
      }
    }
  };

  // Set values for editing
  const handleEdit = (category) => {
    setEditCategory(category._id);
    setCategoryName(category.categoryName);
    setCategoryDescription(category.categoryDescription);
  };

  // Cancel edit
  const handleCancel = () => {
    setEditCategory(null);
    setCategoryName('');
    setCategoryDescription('');
  };

  // Loading UI
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Main Render
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Add/Edit Form */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {editCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Electronics, Clothing"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description
                  </label>
                  <textarea
                    placeholder="Enter a brief description"
                    rows="3"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 resize-none"
                    value={categoryDescription}
                    onChange={(e) => setCategoryDescription(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-2.5 px-4 rounded-lg font-medium text-white transition duration-200 ${
                    isSubmitting
                      ? 'bg-blue-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                  }`}
                >
                  {editCategory ? 'Save Changes' : 'Add Category'}
                </button>

                {editCategory && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="w-full py-2.5 px-4 rounded-lg font-medium text-white transition duration-200 bg-gray-600 hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Category List */}
        <div className="lg:flex-1">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">All Categories</h2>

              {categories.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No categories found. Add your first category!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Category Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {categories.map((category) => (
                        <tr key={category._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {category.categoryName}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-500">
                              {category.categoryDescription}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                            <button
                              className="text-blue-600 hover:text-blue-900"
                              onClick={() => handleEdit(category)}
                            >
                              Edit
                            </button>
                            <button
                              className="text-red-600 hover:text-red-900"
                              onClick={() => handleDelete(category._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
