import axios from "axios";
import env from "#config/env/env.js";

export async function fetchBoxTariffs(date: string) {
    const response = await axios.get("https://common-api.wildberries.ru/api/v1/tariffs/box", {
        headers: {
            Authorization: `Bearer ${env.WB_API_TOKEN}`,
        },
        params: {
            date,
        },
    });

    return response.data;
}
