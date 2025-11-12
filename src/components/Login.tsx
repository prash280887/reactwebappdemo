import React, { useState } from 'react';
import { useNavigate  } from 'react-router-dom';

export const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState<string>('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const u = username.trim();
        const p = password;
        if (!u || !p) {
            setStatus('Please enter username and password.');
            return;
        }

        setStatus('Logging in...');
        // Simulate async login (replace with real auth call)
        setTimeout(() => {
            
            // Dummy check: username 'admin' and password 'password'
            // to be replaced with real authentication logic miccroservice backend call
            if (u === 'admin' && p === 'password') {
                setStatus('Login successful');
                 navigate('/home'); // instead of redirect().
                setStatus('Login successful but no redirect.');
            } else {
                setStatus('Invalid username or password.');
            }
        }, 800);
    };

    const handleReset = () => {
        setUsername('');
        setPassword('');
        setStatus('');
    };

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit} onReset={handleReset} aria-describedby="login-status">
                <div style={{ marginBottom: 8 }}>
                    <label htmlFor="username">Username</label><br />
                    <input
                        id="username"
                        name="username"
                        type="text"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        autoComplete="username"
                    />
                </div>

                <div style={{ marginBottom: 8 }}>
                    <label htmlFor="password">Password</label><br />
                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        autoComplete="current-password"
                    />
                </div>

                <div id="login-status" role="status" aria-live="polite" style={{ minHeight: 20, marginBottom: 8 }}>
                    {status}
                </div>

                <div>
                    <button type="submit">Submit</button>
                    <button type="reset" style={{ marginLeft: 8 }}>Reset</button>
                </div>
            </form>
        </div>
    );
};

export default Login;
