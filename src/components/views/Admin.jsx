import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getAdminUsers, getAdminUserBooks, deleteAdminUser } from "../../api/admin";
import BookCover from "../BookCover";

export default function Admin(){
    const { token, user} = useContext(AuthContext);


    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    
    const [users, setUsers] = useState([])
    const [selectedUser, setSelectedUser] = useState(null)
    const [selectedBooks, setSelectedBooks] = useState([])
    
    const [loadingBooks, setLoadingBooks] = useState(false)
    const [booksError, setBooksError] = useState("")
    
    const [feedback, setFeedback] = useState("")

    const [page, setPage] = useState(1)
    const [refresh, setRefresh] = useState(0)
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 0,
        totalUsers: 0
    })
    const [stats, setStats] = useState({
        adminCount: 0,
        regularCount: 0
    })

    const isAdmin = user?.role ==="admin"

    const isCurrentUser = (item) => {
    const currentUserId = user?.id ?? user?._id;

    return String(item._id) === String(currentUserId);
};

    //obtener todos los usuarios
    useEffect(()=>{
        const loadUsers = async() =>{
            try {
                setLoading(true)
                setError("")

                const result = await getAdminUsers(token, page);

                setUsers(result.users);
                setPagination(result.pagination);
                setStats(result.stats);
            } catch (error) {
                console.error(error);
                setError("Error al obtener los usuarios");
            }
            finally{
                setLoading(false)
            }
        }

        if(isAdmin && token){
            loadUsers();
        } else {
            setLoading(false)
        }
    },[token, isAdmin, page, refresh]);


    //handler para consultar la biblioteca de un usuario

    const handleViewUserBooks = async(selectedUser) =>{
        setSelectedUser(selectedUser)
        setSelectedBooks([])

        setBooksError("")
        setLoadingBooks(true)

        try {
            const result = await getAdminUserBooks(token, selectedUser._id)

            setSelectedBooks(result.books)
        } catch (error) {
            console.error(error)
            setBooksError("Error al obtener los libros del usuario")
        } finally {
            setLoadingBooks(false)
        }
    } 

    //handler para eliminar un usuario

        const handleDeleteUser = async (selected) => {

        const confirmed = window.confirm(
            `¿Eliminar la cuenta de ${selected.name} y todos sus libros? Esta acción es irreversible.`
        );

        if (!confirmed) return;

        setFeedback("");
        setError("");

        try {

            await deleteAdminUser(token, selected._id);

            //Actualizar la lista
            setUsers(prevUsers =>
                prevUsers.filter(item => item._id !== selected._id)
            );
            //Limpiar la selección si el usuario eliminado estaba seleccionado
            if (selectedUser?._id === selected._id) {
                setSelectedUser(null);
                setSelectedBooks([]);
            }

            //Si se borra el ultimo usuario de la pagina retrocede una
            if(users.length === 1 && page > 1){
                setPage(current => current - 1)
            }

            setFeedback(
                `La cuenta de ${selected.name} fue eliminada correctamente`
            );
            // Volver a consultar estadísticas y usuarios
            setRefresh(prev => prev + 1);
        } catch (error) {

            console.error(error);
            setError(
                error.response?.data?.message || "Error al eliminar usuario"
            );
        }
    };

    if (!isAdmin) {
        return (
            <main className="admin-page">
                <div className="admin-container">
                    <p className="admin-feedback admin-feedback--error">
                        No tienes permisos para acceder a esta página.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="admin-page">

            <div className="admin-container">

                {/* Encabezado */}

                <header className="admin-header">

                    <div>
                        <p className="admin-eyebrow">
                            OPENBOOK / ADMINISTRACIÓN
                        </p>

                        <h1>Panel de administración</h1>

                        <p className="admin-description">
                            Gestioná los usuarios y sus bibliotecas.
                        </p>
                    </div>

                </header>


                {/* Estadísticas */}

                <section className="admin-stats">

                    <article className="admin-stat">
                        <span className="admin-stat__label">
                            Usuarios registrados
                        </span>

                        <strong>{pagination.totalUsers}</strong>

                        <span className="admin-stat__caption">
                            Total de cuentas
                        </span>
                    </article>


                    <article className="admin-stat">
                        <span className="admin-stat__label">
                            Administradores
                        </span>

                        <strong>{stats.adminCount}</strong>

                        <span className="admin-stat__caption">
                            Cuentas administrativas
                        </span>
                    </article>


                    <article className="admin-stat">
                        <span className="admin-stat__label">
                            Usuarios normales
                        </span>

                        <strong>{stats.regularCount}</strong>

                        <span className="admin-stat__caption">
                            Cuentas de lectura
                        </span>
                    </article>

                </section>


                {/* Gestión de usuarios */}

                <section className="admin-section">

                    <div className="admin-section__header">

                        <div>
                            <p className="admin-eyebrow">
                                GESTIÓN DE CUENTAS
                            </p>

                            <h2>Usuarios registrados</h2>
                        </div>

                        <span className="admin-counter">
                            {pagination.totalUsers} usuarios
                        </span>

                    </div>


                    {loading && (
                        <p className="admin-message">
                            Cargando usuarios...
                        </p>
                    )}


                    {error && (
                        <p className="admin-feedback admin-feedback--error">
                            {error}
                        </p>
                    )}


                    {feedback && (
                        <p className="admin-feedback admin-feedback--success">
                            {feedback}
                        </p>
                    )}


                    {!loading && !error && users.length === 0 && (
                        <p className="admin-message">
                            No hay usuarios registrados.
                        </p>
                    )}


                    {!loading && users.length > 0 && (
                        <>

                            <div className="admin-table-wrapper">

                                <table className="admin-table">

                                    <thead>
                                        <tr>
                                            <th>Usuario</th>
                                            <th>Correo electrónico</th>
                                            <th>Rol</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>


                                    <tbody>

                                        {users.map((item) => (

                                            <tr key={item._id}>

                                                <td>
                                                    <div className="admin-user">

                                                        <div className="admin-user__avatar">
                                                            {item.name.charAt(0).toUpperCase()}
                                                        </div>

                                                        <span>
                                                            {item.name}
                                                        </span>

                                                    </div>
                                                </td>


                                                <td className="admin-email">
                                                    {item.email}
                                                </td>


                                                <td>
                                                    <span className={`admin-role admin-role--${item.role}`}>
                                                        {item.role === "admin"
                                                            ? "Administrador"
                                                            : "Usuario"}
                                                    </span>
                                                </td>


                                                <td>
                                                    <div className="admin-actions">

                                                        <button
                                                            type="button"
                                                            className="admin-button admin-button--view"
                                                            onClick={() => handleViewUserBooks(item)}
                                                        >
                                                            Ver biblioteca
                                                        </button>


                                                        <button
                                                            type="button"
                                                            className="admin-button admin-button--delete"
                                                            disabled={isCurrentUser(item)}
                                                            title={
                                                                isCurrentUser(item)
                                                                    ? "No puedes eliminar tu propia cuenta"
                                                                    : "Eliminar usuario"
                                                            }
                                                            onClick={() => handleDeleteUser(item)}
                                                        >
                                                            Eliminar
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>


                            {/* Controles de paginación */}

                            {pagination.totalPages > 1 && (

                                <div className="admin-pagination">

                                    <button
                                        type="button"
                                        disabled={page === 1 || loading}
                                        onClick={() => setPage(current => current - 1)}
                                    >
                                        Anterior
                                    </button>

                                    <span>
                                        Página {pagination.currentPage} de {pagination.totalPages}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={page >= pagination.totalPages || loading}
                                        onClick={() => setPage(current => current + 1)}
                                    >
                                        Siguiente
                                    </button>

                                </div>

                            )}

                        </>
                    )}

                </section>


                {/* Biblioteca seleccionada */}

                {selectedUser && (

                    <section className="admin-section admin-library">

                        <div className="admin-section__header">

                            <div>
                                <p className="admin-eyebrow">
                                    BIBLIOTECA PERSONAL
                                </p>

                                <h2>
                                    Libros de {selectedUser.name}
                                </h2>

                                <p className="admin-description">
                                    {selectedUser.email}
                                </p>
                            </div>


                            <button
                                type="button"
                                className="admin-close"
                                onClick={() => {
                                    setSelectedUser(null);
                                    setSelectedBooks([]);
                                    setBooksError("");
                                }}
                            >
                                Cerrar
                            </button>

                        </div>


                        {loadingBooks && (
                            <p className="admin-message">
                                Cargando biblioteca...
                            </p>
                        )}


                        {booksError && (
                            <p className="admin-feedback admin-feedback--error">
                                {booksError}
                            </p>
                        )}


                        {!loadingBooks && !booksError && selectedBooks.length === 0 && (
                            <p className="admin-message">
                                Este usuario todavía no tiene libros en su biblioteca.
                            </p>
                        )}


                        {!loadingBooks && !booksError && selectedBooks.length > 0 && (

                            <div className="admin-books-grid">

                                {selectedBooks.map((book) => (

                                    <article
                                        className="admin-book"
                                        key={book._id}
                                    >

                                        <BookCover
                                            coverId={book.coverId}
                                            title={book.title}
                                            size="M"
                                            className="admin-book__cover"
                                        />

                                        <div className="admin-book__info">

                                            <h3>{book.title}</h3>

                                            <p>
                                                {Array.isArray(book.author)
                                                    ? book.author.join(", ")
                                                    : book.author || "Autor desconocido"}
                                            </p>

                                            <span>
                                                Estado: {book.status || "Sin estado"}
                                            </span>

                                            <span>
                                                Puntuación: {book.rating ?? "Sin puntuar"}
                                            </span>

                                        </div>

                                    </article>

                                ))}

                            </div>

                        )}

                    </section>

                )}

            </div>
        </main>
    );
}
