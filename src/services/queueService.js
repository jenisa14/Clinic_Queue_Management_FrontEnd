import { api } from "./api";

export async function getAllQueues() {

    try {
        const response = await api.get("/queue");
        return response.data;
    } catch (error) {
        console.error("Error fetching queues:", error);
        throw error;
    }

}


export async function updatequeue(id, data) {

    const response = await api.put(`/queue/${id}`, data);
    return response.data;

}

