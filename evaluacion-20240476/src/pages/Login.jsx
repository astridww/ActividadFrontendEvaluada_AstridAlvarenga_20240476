import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'

//Aca hacemos la lista de usuarios para el login, seran datos quemados por lo que estos datos no vienen de ninguna API
const users = [
    {
        id: 1,
        email: 'john@gmail.com',
        username: 'johnd',
        password: 'm38rmF$'
    },
    {
        id: 2,
        email: 'morrison@gmail.com',
        username: 'mor_2314',
        password: '83r5^_'
    },
    {
        id: 3,
        email: 'kevin@gmail.com',
        username: 'kevinryan',
        password: 'kev02937@'
    }
]

const Login = () => {
    //Estados que sirven para controlar los campos del formulario de Login y su comportamiento
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rememberMe, setRememberMeEmail] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        //Si ya esta existente un token significa que el usuario esta autenticado, por lo que redirige directamente a el apartado de inicio
        const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
        if (token) {
            navigate('/home')
        }
    }, [navigate])

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')

        // Validacion si los campos estan vacíos le pide que los complete.
        if (!email.trim() || !password) {
            setError('Por favor completa email y contraseña.')
            return
        }

        setLoading(true)

        try {
            // Busca en la lista local de usuarios el email y contraseña ingresados.
            const user = users.find(
                (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
            )

            if (!user) {
                // Si no existe, se lanza un error y se muestra al usuario.
                throw new Error('Email o contraseña incorrectos.')
            }

            // Generamos un token falso para simular autenticación.
            const token = `token-${user.id}-${Date.now()}`
            const storage = rememberMe ? localStorage : sessionStorage
            storage.setItem('fakestore_token', token)
            storage.setItem('fakestore_user', user.username)
            storage.setItem('fakestore_email', user.email)

            // Se redirige a la página de inicio luego de que hayamos iniciado sesión.
            navigate('/home')
        } catch (error_) {
            setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img
                        alt="Your Company"
                        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                        className="mx-auto h-10 w-auto"
                    />
                    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                        Inicia sesión en tu cuenta
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

                    <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                                Correo electrónico
                            </label>
                            <div className="mt-2">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="juanalvaren@gmail.com"
                                    required
                                    autoComplete="email"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">
                                    Contraseña
                                </label>
                                <div className="text-sm">
                                    <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                                    </a>
                                </div>
                            </div>
                            <div className="mt-2">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="***********"
                                    required
                                    autoComplete="current-password"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(event) => setRememberMeEmail(event.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                Guardar sesión
                            </label>
                            <button type="button" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
                                ¿Olvidaste tu contraseña?
                            </button>
                        </div>

                        {error && (
                            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert" aria-live="polite">
                                {error}
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            >
                                Inicia sesión 
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login;