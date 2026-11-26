import { useCallback, useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = useCallback(async ({ email, password }) => {
        setLoading(true);

        try {
            const data = await login({ email, password });
            setUser(data.user);
            return data;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setUser]);

    const handleRegister = useCallback(async ({ username, email, password }) => {
        setLoading(true);

        try {
            const data = await register({ username, email, password });
            setUser(data.user);
            return data;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setUser]);

    const handleLogout = useCallback(async () => {
        setLoading(true);

        try {
            const data = await logout();
            setUser(null);
            return data;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setUser]);

    useEffect(() => {
        let isMounted = true;

        const getAndSetUser = async () => {
            try {
                const data = await getMe();
                if (isMounted) {
                    setUser(data.user);
                }
            } catch {
                // Ignore failed session hydration and let the app fall back to the login flow.
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        getAndSetUser();

        return () => {
            isMounted = false;
        };
    }, [setLoading, setUser]);

    return { user, loading, handleRegister, handleLogin, handleLogout };
};