import { api } from "./api";

export async function getAllAppointments() {

    try {
        const response = await api.get("/appointments/my");
        return response.data;
    } catch (error) {
        console.error("Error fetching Appointments:", error);
        throw error;
    }

}

export async function GetById(id, data) {

    const response = await api.get(`/appointments/${id}`, data);
    return response.data;

}

export async function insertAppointments(data) {

    const response = await api.post("/appointments", data);
    return response.data;

}
