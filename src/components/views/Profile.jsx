
import { AuthContext } from "../../context/AuthContext.jsx";
import { useState, useEffect, useContext } from "react";
import { getProfile, updateProfile, deleteProfile } from "../../api/users.js";
import { useNavigate } from "react-router-dom";

export default function Profile() {

    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();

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
    const [deleteError, setDeleteError] = useState("");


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

        const wantsPasswordChange = Boolean(
            formData.currentPassword ||
            formData.newPassword ||
            formData.confirmPassword
        );

        if (wantsPasswordChange) {

            if (
                !formData.currentPassword ||
                !formData.newPassword ||
                !formData.confirmPassword
            ) {
                setFormError("Completá los tres campos de contraseña.");
                return;
            }

            if (formData.newPassword !== formData.confirmPassword) {
                setFormError("Las nuevas contraseñas no coinciden.");
                return;
            }
        }

        const profileData = {
            name: formData.name,
            email: formData.email
        };

        if (wantsPasswordChange) {
            profileData.currentPassword = formData.currentPassword;
            profileData.newPassword = formData.newPassword;
        }

        try {
            setSaving(true);

            await updateProfile(profileData, token);

            const updatedProfile = await getProfile(token);

            setProfile(updatedProfile);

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


    // Eliminar el perfil

    const handleDeleteProfile = async (event) => {

        event.preventDefault();

        if (!deletePassword) {
            setDeleteError("Ingresa tu contraseña actual");
            return;
        }

        const confirmDelete = window.confirm(
            "¿Seguro que deseas eliminar el perfil?"
        );

        if (!confirmDelete) return;

        try {
            setDeleting(true);
            setDeleteError("");

            await deleteProfile(token, deletePassword);

            logout();
            navigate("/", { replace: true });

        } catch (error) {
            console.error(error);

            setDeleteError(
                error.response?.data?.message ||
                "No se pudo eliminar el perfil, intentalo nuevamente"
            );

        } finally {
            setDeleting(false);
        }
    };


    // Estados de carga y error

    if (loading) {
        return (
            <main className="profile-page">
                <div className="profile-container">
                    <p className="profile-state">Cargando perfil...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="profile-page">
                <div className="profile-container">
                    <p className="profile-state profile-state--error">
                        {error}
                    </p>
                </div>
            </main>
        );
    }

    if (!profile) {
        return (
            <main className="profile-page">
                <div className="profile-container">
                    <p className="profile-state">Perfil no encontrado.</p>
                </div>
            </main>
        );
    }


    // Formatear fecha de nacimiento

    const birthDate = profile.birthDate
        ? profile.birthDate.slice(0, 10).split("-").reverse().join("/")
        : "Sin información";


    // Renderizar perfil

    return (

        <main className="profile-page">

            <div className="profile-container">

                {/* CABECERA */}

                <header className="profile-header">

                    <span className="profile-header__eyebrow">
                        TU CUENTA PERSONAL
                    </span>

                    <h1 className="profile-header__title">
                        Mi perfil
                    </h1>

                    <p className="profile-header__subtitle">
                        Administra tu información y tus datos de acceso.
                    </p>

                </header>


                {/* TARJETA PRINCIPAL */}

                <section className="profile-panel">

                    {isEditing ? (

                        /* FORMULARIO DE EDICIÓN */

                        <form
                            className="profile-form"
                            onSubmit={handleUpdateProfile}
                        >

                            <div className="profile-panel__heading">

                                <div>
                                    <h2>Editar información</h2>
                                    <p>Actualiza los datos de tu cuenta.</p>
                                </div>

                            </div>


                            {/* INFORMACIÓN PERSONAL */}

                            <section className="profile-form__section">

                                <h3>Información personal</h3>

                                <div className="profile-form__grid">

                                    <div className="profile-field">

                                        <label htmlFor="name">
                                            Nombre
                                        </label>

                                        <input
                                            className="profile-input"
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>


                                    <div className="profile-field">

                                        <label htmlFor="email">
                                            Correo electrónico
                                        </label>

                                        <input
                                            className="profile-input"
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>


                                    <div className="profile-field profile-field--readonly">

                                        <label>Fecha de nacimiento</label>

                                        <p>{birthDate}</p>

                                    </div>

                                </div>

                            </section>


                            {/* CAMBIO DE CONTRASEÑA */}

                            <section className="profile-form__section">

                                <h3>Cambiar contraseña</h3>

                                <p className="profile-form__hint">
                                    Dejá estos campos vacíos si no querés modificar tu contraseña.
                                </p>

                                <div className="profile-form__grid">

                                    <div className="profile-field">

                                        <label htmlFor="currentPassword">
                                            Contraseña actual
                                        </label>

                                        <input
                                            className="profile-input"
                                            type="password"
                                            id="currentPassword"
                                            name="currentPassword"
                                            value={formData.currentPassword}
                                            onChange={handleChange}
                                            autoComplete="current-password"
                                        />

                                    </div>


                                    <div className="profile-field">

                                        <label htmlFor="newPassword">
                                            Nueva contraseña
                                        </label>

                                        <input
                                            className="profile-input"
                                            type="password"
                                            id="newPassword"
                                            name="newPassword"
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                        />

                                    </div>


                                    <div className="profile-field">

                                        <label htmlFor="confirmPassword">
                                            Confirmar nueva contraseña
                                        </label>

                                        <input
                                            className="profile-input"
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                        />

                                    </div>

                                </div>

                            </section>


                            {formError && (
                                <p className="profile-error" role="alert">
                                    {formError}
                                </p>
                            )}


                            <div className="profile-actions">

                                <button
                                    type="submit"
                                    className="profile-button profile-button--primary"
                                    disabled={saving}
                                >
                                    {saving ? "Guardando..." : "Guardar cambios"}
                                </button>

                                <button
                                    type="button"
                                    className="profile-button profile-button--secondary"
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    Cancelar
                                </button>

                            </div>

                        </form>

                    ) : (

                        /* VISTA DEL PERFIL */

                        <>

                            <div className="profile-summary">

                                <div className="profile-avatar">
                                    {profile.name?.charAt(0).toUpperCase() || "?"}
                                </div>

                                <div className="profile-summary__details">

                                    <span>CUENTA PERSONAL</span>

                                    <h2>{profile.name}</h2>

                                    <p>{profile.email}</p>

                                </div>

                            </div>


                            <div className="profile-info-grid">

                                <div className="profile-info">

                                    <span>Nombre completo</span>
                                    <p>{profile.name}</p>

                                </div>

                                <div className="profile-info">

                                    <span>Correo electrónico</span>
                                    <p>{profile.email}</p>

                                </div>

                                <div className="profile-info">

                                    <span>Fecha de nacimiento</span>
                                    <p>{birthDate}</p>

                                </div>

                            </div>


                            <div className="profile-actions">

                                <button
                                    type="button"
                                    className="profile-button profile-button--primary"
                                    onClick={handleEdit}
                                >
                                    Editar perfil
                                </button>

                            </div>

                        </>

                    )}

                </section>


                {/* ELIMINAR CUENTA */}

                {!isEditing && (

                    <section className="profile-danger-zone">

                        <div className="profile-danger-zone__heading">

                            <h2>Zona de seguridad</h2>

                            <p>
                                La eliminación de tu cuenta es permanente
                                y también eliminará todos los libros de tu biblioteca.
                            </p>

                        </div>


                        {!showDeleteForm ? (

                            <button
                                type="button"
                                className="profile-button profile-button--danger"
                                onClick={() => {
                                    setShowDeleteForm(true);
                                    setDeleteError("");
                                }}
                            >
                                Eliminar cuenta
                            </button>

                        ) : (

                            <form
                                className="profile-delete-form"
                                onSubmit={handleDeleteProfile}
                            >

                                <div className="profile-field">

                                    <label htmlFor="deletePassword">
                                        Confirma tu contraseña actual
                                    </label>

                                    <input
                                        className="profile-input"
                                        type="password"
                                        id="deletePassword"
                                        value={deletePassword}
                                        onChange={(e) => setDeletePassword(e.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />

                                </div>


                                {deleteError && (
                                    <p className="profile-error" role="alert">
                                        {deleteError}
                                    </p>
                                )}


                                <div className="profile-actions">

                                    <button
                                        type="submit"
                                        className="profile-button profile-button--danger"
                                        disabled={deleting}
                                    >
                                        {deleting ? "Eliminando..." : "Confirmar eliminación"}
                                    </button>

                                    <button
                                        type="button"
                                        className="profile-button profile-button--secondary"
                                        disabled={deleting}
                                        onClick={() => {
                                            setShowDeleteForm(false);
                                            setDeletePassword("");
                                            setDeleteError("");
                                        }}
                                    >
                                        Cancelar
                                    </button>

                                </div>

                            </form>

                        )}

                    </section>

                )}

            </div>

        </main>
    );

}
