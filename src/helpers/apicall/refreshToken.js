import { BASE_URL } from "../../environments";

export const refreshAccessToken = async () => {
    try {
        const userStr = localStorage.getItem("user");
        if (!userStr) throw new Error("No user data found");

        const user = JSON.parse(userStr);
        const refreshToken = user.refreshToken;

        if (!refreshToken) throw new Error("No refresh token found");

        const response = await fetch(`${BASE_URL}/auth/refresh-token`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": `Bearer ${user.token}`,
            },
            body: JSON.stringify({ refreshToken }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to refresh token");
        }

        // This is a raw fetch, so the `success` field added by request.js is
        // absent here — the backend's own field is `status: 'success'`.
        const accessToken = data.data?.tokens?.accessToken || data.token;

        if ((data.status === "success" || data.success) && accessToken) {
            const updatedUser = {
                ...user,
                token: accessToken,
                refreshToken:
                    data.data?.tokens?.refreshToken || data.refreshToken || user.refreshToken,
            };
            localStorage.setItem("user", JSON.stringify(updatedUser));
            return accessToken;
        } else {
            throw new Error("Invalid response from refresh endpoint");
        }
    } catch (error) {
        console.error("Token refresh failed:", error);
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event('userLoginStatusChanged'));
        throw error;
    }
};
