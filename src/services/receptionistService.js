import { api } from "./api";

export async function getAllQueue() {

    try {
        const response = await api.get("/queue");
        return response.data;
    } catch (error) {
        console.error("Error fetching queue:", error);
        throw error;
    }

}

export async function updateQueue(id, data) {

    const response = await api.put(`/queue/${id}`, data);
    return response.data;

}
