import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import './Login.css'

const INITIAL_FORM_DATA = {
    email: '',
    password: '',
}

function Login() {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA)

    const [formErrors, setFormErrors] = useState({})

    const [isSubmitting, setIsSubmitting] = useState(false)

    const [status, setStatus] = useState({ type: 'idle', message: '' })

    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))

        setFormErrors((previous) => ({
            ...previous,
            [name]: '',
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        const submittedData = {
            email: formData.email,
            password: formData.password,
            submittedAt: new Date().toISOString(),
        }
        console.log('Login form values:', submittedData)

        setIsSubmitting(true)
        setStatus({ type: 'idle', message: '' })

        await new Promise((resolve) => setTimeout(resolve, 800))

        setStatus({
            type: 'success',
            message: 'Form submitted. Check console for entered values.',
        })
        setFormErrors({})

        setIsSubmitting(false)

        navigate("/home");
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
                            aria-invalid={Boolean(formErrors.email)}
                            aria-describedby={formErrors.email ? 'email-error' : undefined}
                        />
                        {formErrors.email && (
                            <p id="email-error" className="error-text">
                                {formErrors.email}
                            </p>
                        )}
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
                            aria-invalid={Boolean(formErrors.password)}
                            aria-describedby={formErrors.password ? 'password-error' : undefined}
                        />
                        {formErrors.password && (
                            <p id="password-error" className="error-text">
                                {formErrors.password}
                            </p>
                        )}
                    </div>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>

                {status.type !== 'idle' && (
                    <p className={`status-message ${status.type}`} role="status" aria-live="polite">
                        {status.message}
                    </p>
                )}
            </section>
        </main>
    )
}

export default Login
