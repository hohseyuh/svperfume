'use client';

import { useFormState } from 'react-dom';
import { loginAction } from '@/lib/auth';

export default function AdminLoginPage() {
    const [state, formAction] = useFormState(loginAction, {});

    return (
        <div className="adminLogin">
            <div className="adminLoginCard">
                <div className="adminLoginLogo">SV</div>
                <h1 className="adminLoginTitle">Admin Panel</h1>
                <p className="adminLoginSub">Daxil olmaq üçün şifrəni daxil edin</p>

                <form action={formAction} className="adminLoginForm">
                    <div className="adminField">
                        <label htmlFor="password" className="adminLabel">Şifrə</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            autoFocus
                            className="adminInput"
                            placeholder="••••••••"
                        />
                    </div>

                    {state?.error && (
                        <p className="adminLoginError">{state.error}</p>
                    )}

                    <button type="submit" className="adminBtn adminBtnPrimary">
                        Daxil ol
                    </button>
                </form>
            </div>
        </div>
    );
}
