import { api } from "./api";

export async function getAllQueue() {

    try {
        const response = await api.get("/doctor/queue");
        return response.data;
    } catch (error) {
        console.error("Error fetching queue:", error);
        throw error;
    }

}

export async function addReports(id, data) {

    const response = await api.post(`/reports/${id}`, data);
    return response.data;

}

export async function addPrescriptions(appointmentid, data) {

    const response = await api.post(`/reports/${appointmentid}`, data);
    return response.data;

}