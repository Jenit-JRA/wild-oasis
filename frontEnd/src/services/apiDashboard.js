
import { apiRequest } from "./apiRequest";

export async function getDashboard() {
    const res = await apiRequest(
        "http://localhost:3000/api/v1/dashboard"
    );

    const result = await res.json();

    if (!res.ok) {
        throw new Error(
            result.message || "Failed to fetch dashboard data."
        );
    }

    return result.data;
}
