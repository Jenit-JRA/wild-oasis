
import { apiRequest } from "./apiRequest";
import { API_BASE_URL } from "./apiConfig";

const BASE_URL = `${API_BASE_URL}/bookings`;

export async function getMyBookings() {
  const response = await apiRequest(`${BASE_URL}/my-bookings`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Bookings could not be loaded.");
  }

  return result.data.bookings;
}

export async function createBooking(payload) {
  const response = await apiRequest(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Booking could not be created.");
  }

  return result;
}

export async function manageBooking(id) {
  const response = await apiRequest(`${BASE_URL}/${id}`, {
    method: "PATCH",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Booking could not be updated.");
  }

  return result;
}

export async function getAllBookings({ page, limit, status, search }) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    status,
    search,
  });

  const response = await apiRequest(`${BASE_URL}?${params}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch bookings.");
  }

  const {
    data: { bookings },
    totalBookings,
    totalPages,
    currentPage,
    pageSize,
  } = result;

  return {
    bookings,
    totalBookings,
    totalPages,
    currentPage,
    pageSize,
  };
}
