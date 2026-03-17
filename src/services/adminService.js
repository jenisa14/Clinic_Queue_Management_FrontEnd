import { api } from "./api";

export async function getAllClinic() {

    try {
        const response = await api.get("/admin/clinic");
        return response.data;
    } catch (error) {
        console.error("Error fetching clinic:", error);
        throw error;
    }

}

export async function getAllUsers() {

    try {
        const response = await api.get("/admin/users");
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }

}

export async function addUser(data) {
    try {
        const response = await api.post("/admin/users", data);
        return response.data;
    } catch (error) {
        console.error("Error adding user:", error);
        throw error;
    }
}
