import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import './Login.css'

const INITIAL_FORM_DATA = {
    email: '',
    password: '',
}

function Login() {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA)
    const [error, setError] = useState('') // Added to fix the undefined error state.

    const navigate = useNavigate()

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        if (
            formData.email === "sanjaynesan007@gmail.com" &&
            formData.password === "sanjay@2005"
        ) {
            setError('') // Clear the error before navigating on success.
            navigate("/home")
        } else {
            setError('Invalid Email or Password')
        }
    }

    return (
        <main className="login-page">
            <section className="login-panel" aria-label="Login form">
                <p className="login-kicker">Secure area</p>
                <h1>Sign in</h1>
                <p className="login-copy">Use your account to continue.</p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </div>
                    
                    {error && (
                        <p style={{ color: "red", marginTop: "10px" }}>
                            {error}
                        </p>
                    )}
                    <button type="submit">Sign in</button>
                </form>
            </section>
        </main>
    )
}

export default Login
