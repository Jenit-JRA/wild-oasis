
import { apiRequest } from "./apiRequest";
import { API_BASE_URL } from "./apiConfig";

const BASE_URL = `${API_BASE_URL}/cabins`;

// Reusable error handler
async function handleResponse(response, errorMessage) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || errorMessage);
    }

    return data?.data;
}

export async function getCabins() {
    const response = await apiRequest(BASE_URL);

    return handleResponse(response, "Cabins could not be loaded.");
}

export async function createCabin(payload) {
    const formData = new FormData();

    formData.append("name", payload.name);
    formData.append("regularPrice", payload.regularPrice);
    formData.append("maxCapacity", payload.maxCapacity);
    formData.append("discount", payload.discount);
    formData.append("description", payload.description);
    formData.append("image", payload.image[0]);

    const response = await apiRequest(BASE_URL, {
        method: "POST",
        body: formData,
    });

    return handleResponse(response, "Cabin could not be created.");
}

export async function updateCabin(id, payload) {
    const formData = new FormData();

    formData.append("name", payload.name);
    formData.append("regularPrice", payload.regularPrice);
    formData.append("maxCapacity", payload.maxCapacity);
    formData.append("discount", payload.discount);
    formData.append("description", payload.description);

    if (payload.image?.[0]) {
        formData.append("image", payload.image[0]);
    }

    const response = await apiRequest(`${BASE_URL}/${id}`, {
        method: "PATCH",
        body: formData,
    });

    return handleResponse(response, "Cabin could not be updated.");
}

export async function deleteCabin(id) {
    const response = await apiRequest(`${BASE_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Cabin could not be deleted.");
    }

    return true;
}
