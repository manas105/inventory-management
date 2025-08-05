import Category from '../model/Categories.js';

const addCategory = async (req, res) => {
    try {
        const { categoryName, categoryDescription } = req.body;

        // Check if the category already exists
        const existingCategory = await Category.findOne({ categoryName });
        if (existingCategory) {
            return res.status(400).json({ success: false, message: "Category already exists" });
        }

        // Create a new category
        const newCategory = new Category({
            categoryName,
            categoryDescription
        });

        await newCategory.save();
        return res.status(201).json({ 
            success: true, 
            message: "Category added successfully",
            category: newCategory
        });

    } catch (error) {
        console.error("Error adding category:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Internal server error",
            error: error.message 
        });
    }
};

const getCategories = async (req, res) => {
    try {
        const categories = await Category.find().lean();
        console.log('Found categories in DB:', categories);
        return res.status(200).json({
            success: true,
            categories: categories
        });
    } catch (error) {
        console.error("Error in getCategories:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Failed to fetch categories",
            error: error.message
        });
    }
};

const updateCategory = async (req, res) => {
    try {
        const {id} = req.params;
        const {categoryName, categoryDescription} = req.body;

        // Check if the category exists
        const existingCategory = await Category.findById(id);
        if (!existingCategory) {
            return res.status(404).json({success: false, message: "Category not found"});
        }
        const updatedCategory = await Category.findByIdAndUpdate(id, {categoryName, categoryDescription}, {new: true});
        return res.status(200).json({success: true, message: "Category updated successfully", category: updatedCategory});
    } catch (error) {
        console.error("Error updating category:", error);
        return res.status(500).json({success: false, message: "Internal server error", error: error.message});
    }
};

const deleteCategory = async (req, res) => {
    try {
       const {id} = req.params;

       const existingCategory = await Category.findById(id);
       if (!existingCategory) {
           return res.status(404).json({success: false, message: "Category not found"});
       }
      await Category.findByIdAndDelete(id);
      return res.status(200).json({success: true, message: "Category deleted successfully"});
    } catch (error) {
        console.error("Error deleting category:", error);
        return res.status(500).json({success: false, message: "Internal server error", error: error.message});
    }
};

export {addCategory,getCategories,updateCategory,deleteCategory}