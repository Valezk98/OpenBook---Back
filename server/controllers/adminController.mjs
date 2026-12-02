import book from "../model/bookModel.mjs";
import user from "../model/userModel.mjs";


//obtener todos los usuarios

export const getUsers = async (req, res) => {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = 10;
        const skip = (page - 1) * limit;

        const [users, totalUsers, adminCount, regularCount] = await Promise.all([
            user.find().select("_id name email role").sort({ name: 1 }).skip(skip).limit(limit),

            user.countDocuments(),
            user.countDocuments({ role: "admin" }),
            user.countDocuments({ role: "user" })
        ]);

        res.status(200).json({
            users,
            pagination: {
                currentPage: page,
                limit,
                totalUsers,
                totalPages: Math.ceil(totalUsers / limit)
            },
            stats: {
                adminCount,
                regularCount
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "No se pudieron obtener los usuarios"
        });
    }
};

//obtener la biblioteca de un usuario

export const getUserBooks = async (req,res)=>{
    try {
        const { userId } = req.params;

        const selectedUser = await user.findById(userId).select("_id name email")

        if(!selectedUser){
            return res.status(404).json({ message: "Usuario no encontrado"})
        }

        const books = await book.find({ userId }).sort({ dateAdded: -1})

        res.status(200).json({ user: selectedUser, books })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message : 'No se pudo obtener la biblioteca: ', error: error.message})
    }
}

export const deleteUser = async(req, res)=>{
    try{
        const { userId } = req.params;

        // Evitar que el administrador elimine su propia cuenta
        if (String(req.user.userId) === userId) {
            return res.status(400).json({
                message: "No puedes eliminar tu propia cuenta desde el panel"
            });
        }

        const selectedUser = await user.findById(userId);

        if(!selectedUser){
            return res.status(404).json({ message: "Usuario no encontrado"})
        }

        // Eliminar los libros del usuario

        const deleteBooks = await book.deleteMany({ userId });

        await user.findByIdAndDelete(userId);

        res.status(200).json({ message: "Usuario eliminado correctamente", deletedBooksCount: deleteBooks.deletedCount })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message : 'No se pudo eliminar el usuario: ', error: error.message})}
}