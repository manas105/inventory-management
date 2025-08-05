import User from '../model/User.js';
import bcrypt from 'bcrypt';
const addUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        // Check if the category already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }


        const hashPassword = await bcrypt.hash(password, 10);
        // Create a new category
        const newUser = new User({
            name,
            email,
            password:hashPassword,
            address,
            role
        });

        await newUser.save();
        return res.status(201).json({ 
            success: true, 
            message: "User added successfully",
            user: newUser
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

const getUsers = async (req, res) => {
    try {
        const users = await User.find().lean();
        console.log('Found users in DB:', users);
        return res.status(200).json({
            success: true,
            users: users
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

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password, address, role } = req.body;
        
        const updateData = { name, email, address, role };
        
        // Only update password if it's provided
        if (password) {
            const hashPassword = await bcrypt.hash(password, 10);
            updateData.password = hashPassword;
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Remove password from the response
        const userResponse = updatedUser.toObject();
        delete userResponse.password;

        return res.status(200).json({ 
            success: true, 
            message: "User updated successfully",
            user: userResponse
        });
    } catch (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Internal server error",
            error: error.message 
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        return res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export { addUser, getUsers, updateUser, deleteUser }