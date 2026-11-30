import { AuthContext } from "../../context/AuthContext.jsx";
import { useState, useEffect, useContext } from "react";
import { getProfile, updateProfile, deleteProfile } from "../../api/users.js";
import { useNavigate } from "react-router-dom";

export default function Profile() {

    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate()

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showDeleteForm, setShowDeleteForm] = useState(false);
    const [deletePassword, setDeletePassword] = useState("");
    const [deleting, setDeleting] = useState(false);
    const [deleteError,  setDeleteError]= useState("");


    // Obtener información del perfil
    useEffect(() => {

        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getProfile(token);

                setProfile(data);

            } catch (error) {
                console.error(error);
                setError("No se pudo obtener el perfil, por favor recarga la página");

            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchProfile();
        } else {
            setLoading(false);
        }

    }, [token]);


    // Preparar los datos para editar
    const handleEdit = () => {

        setFormData({
            name: profile.name,
            email: profile.email,
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

        setFormError("");
        setIsEditing(true);
    };


    // Actualizar los campos del formulario
    const handleChange = (event) => {

        setFormData((prevData) => ({
            ...prevData,
            [event.target.name]: event.target.value
        }));

    };


    // Guardar los cambios del perfil
    const handleUpdateProfile = async (event) => {

        event.preventDefault();

        setFormError("");

        // Comprobar si el usuario quiere cambiar la contraseña
        const wantsPasswordChange = Boolean(
            formData.currentPassword ||
            formData.newPassword ||
            formData.confirmPassword
        );

        // Comprobar que los tres campos estén completos
        if (wantsPasswordChange) {

            if (
                !formData.currentPassword ||
                !formData.newPassword ||
                !formData.confirmPassword
            ) {
                setFormError("Completá los tres campos de contraseña.");
                return;
            }

            // Comprobar que las nuevas contraseñas coincidan
            if (formData.newPassword !== formData.confirmPassword) {
                setFormError("Las nuevas contraseñas no coinciden.");
                return;
            }
        }


        // Preparar los datos para enviar al backend
        const profileData = {
            name: formData.name,
            email: formData.email
        };

        // Agregar las contraseñas si el usuario quiere modificarlas
        if (wantsPasswordChange) {

            profileData.currentPassword = formData.currentPassword;
            profileData.newPassword = formData.newPassword;

        }


        try {
            setSaving(true);

            await updateProfile(profileData, token)

            const updatedProfile = await getProfile(token);

            setProfile(updatedProfile);

            // Limpiar los campos del formulario
            setFormData({
                name: updatedProfile.name,
                email: updatedProfile.email,
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

            setIsEditing(false);

        } catch (error) {

            console.error(error);

            setFormError(
                error.response?.data?.message ||
                "No se pudo actualizar el perfil."
            );

        } finally {
            setSaving(false);
        }

    };


    // Cancelar edición
    const handleCancel = () => {

        setIsEditing(false);
        setFormError("");

    };

    //eliminar el perfil

    const handleDeleteProfile = async(event)=>{
        event.preventDefault()

        if(!deletePassword){
            setDeleteError("Ingresa tu contraseña actual");
            return;
        }
        const confirmDelete = window.confirm("¿Seguro que deseas eliminar el perfil?");


        if(!confirmDelete){
            return;
        }

        try {
            setDeleting(true)
            setDeleteError("")

            await deleteProfile(token, deletePassword);

            logout()
            navigate("/", {replace: true})
        } catch (error) {
            console.error(error)
            setDeleteError(error.response?.data?.message||"No se pudo eliminar el perfil, intentalo nuevamente")
        } finally {
            setDeleting(false)
        }
    }


    // Estados de carga y error
    if (loading) {
        return <p>Cargando perfil...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!profile) {
        return <p>Perfil no encontrado.</p>;
    }


    // Formatear fecha de nacimiento
    const birthDate = profile.birthDate
        ? profile.birthDate.slice(0, 10).split("-").reverse().join("/")
        : "Sin información";


    // Renderizar perfil
    return (

        <main>

            <h1>Perfil de {profile.name}</h1>

            {isEditing ? (

                <form onSubmit={handleUpdateProfile}>

                    <h2>Información personal</h2>

                    <div>
                        <label htmlFor="name">Nombre:</label>

                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div>
                        <label htmlFor="email">Correo electrónico:</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div>
                        <p>
                            <strong>Fecha de nacimiento:</strong> {birthDate}
                        </p>
                    </div>


                    <hr />


                    <h2>Cambiar contraseña</h2>

                    <p>
                        (Dejá estos campos vacíos si no querés modificar tu contraseña.)
                    </p>


                    <div>
                        <label htmlFor="currentPassword">
                            Contraseña actual:
                        </label>

                        <input
                            type="password"
                            id="currentPassword"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </div>


                    <div>
                        <label htmlFor="newPassword">
                            Nueva contraseña:
                        </label>

                        <input
                            type="password"
                            id="newPassword"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </div>


                    <div>
                        <label htmlFor="confirmPassword">
                            Confirmar nueva contraseña:
                        </label>

                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </div>


                    {formError && <p>{formError}</p>}


                    <button type="submit" disabled={saving}>
                        {saving ? "Guardando..." : "Guardar cambios"}
                    </button>

                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={saving}
                    >
                        Cancelar
                    </button>

                </form>

            ) : (

                <>
                    <p>
                        <strong>Nombre:</strong> {profile.name}
                    </p>

                    <p>
                        <strong>Correo electrónico:</strong> {profile.email}
                    </p>

                    <p>
                        <strong>Fecha de nacimiento:</strong> {birthDate}
                    </p>


                    <button onClick={handleEdit}>
                        Editar perfil
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setShowDeleteForm(true);
                            setDeleteError("");
                        }}
                    >
                        Eliminar cuenta
                    </button>

                    {showDeleteForm && (
                        <form onSubmit={handleDeleteProfile}>

                            <p>
                                Esta acción va a eliminar permanentemente tu cuenta
                                y todos los libros de tu biblioteca.
                            </p>

                            <div>
                                <label htmlFor="deletePassword">
                                    Contraseña actual:
                                </label>

                                <input
                                    type="password"
                                    id="deletePassword"
                                    value={deletePassword}
                                    onChange={(e) => setDeletePassword(e.target.value)}
                                    autoComplete="current-password"
                                    required
                                />
                            </div>

                            {deleteError && <p>{deleteError}</p>}

                            <button type="submit" disabled={deleting}>
                                {deleting ? "Eliminando..." : "Confirmar eliminación"}
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => {
                                    setShowDeleteForm(false);
                                    setDeletePassword("");
                                    setDeleteError("");
                                }}
                            >
                                Cancelar
                            </button>

                        </form>
                    )}

                </>

            )}
        </main>
    );

}