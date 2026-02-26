import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, KeyRound } from 'lucide-react';

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const { resetPassword } = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setMessage("");
            setError("");
            setLoading(true);
            await resetPassword(email);
            setMessage("Check your inbox for further instructions.");
        } catch (err) {
            setError("Failed to reset password: " + err.message);
        }
        setLoading(false);
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backgroundColor: '#FFFFFF', position: 'relative' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="card"
                style={{ width: '100%', maxWidth: '400px', backgroundColor: '#F5F6F2', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '2rem', borderRadius: '1rem' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem', color: '#2F2F2F' }}>Password Reset</h2>
                    <p style={{ color: '#7A7A7A' }}>Enter your email to reset your password</p>
                </div>

                {error && <div className="error-message" style={{ background: '#F9E0DB', color: '#B95C4C', padding: '0.75rem', borderRadius: '12px', fontSize: '0.9rem', textAlign: 'center', marginBottom: '1rem' }}>{error}</div>}
                {message && <div style={{ background: '#E3EEF6', color: '#5E7F99', padding: '0.75rem', borderRadius: '12px', fontSize: '0.9rem', textAlign: 'center', marginBottom: '1rem' }}>{message}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group" style={{ marginBottom: '1rem' }}>
                        <label className="label" style={{ color: '#7A7A7A', display: 'block', marginBottom: '0.5rem' }}>Email</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7A7A7A' }} />
                            <input
                                type="email"
                                className="input-field"
                                style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', backgroundColor: '#F5F6F2', color: '#2F2F2F', border: '1px solid #E3E5DF', borderRadius: '0.5rem', outline: 'none' }}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <button disabled={loading} className="btn" style={{ width: '100%', marginTop: '1rem', backgroundColor: '#F2C572', color: '#2F2F2F', padding: '0.75rem', borderRadius: '0.5rem', border: 'none', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {loading ? 'Sending...' : (
                            <>
                                <KeyRound size={18} style={{ marginRight: '8px' }} />
                                Reset Password
                            </>
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: '#7A7A7A' }}>
                    <Link to="/login" style={{ color: '#7A7A7A', fontWeight: '600' }}>Back to Login</Link>
                </div>
                <div style={{ marginTop: '0.5rem', textAlign: 'center', fontSize: '0.875rem', color: '#7A7A7A' }}>
                    Need an account? <Link to="/signup" style={{ color: '#7A7A7A', fontWeight: '600' }}>Sign Up</Link>
                </div>
            </motion.div>
        </div>
    );
}
