
import { apiRequest } from "./apiRequest";
import { API_BASE_URL } from "./apiConfig";

export async function getDashboard() {
    const res = await apiRequest(`${API_BASE_URL}/dashboard`);

    const result = await res.json();

    if (!res.ok) {
        throw new Error(
            result.message || "Failed to fetch dashboard data."
        );
    }

    return result.data;
}
