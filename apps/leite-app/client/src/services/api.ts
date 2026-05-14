const isLocalhost = location.href.includes("localhost");
const API_URL = (isLocalhost ? "http://localhost:3011" : location.origin) + "/api";

export async function apiFetch(
    endpoint: string,
    options?: RequestInit
)
{
    const response =
        await fetch(
            `${API_URL}${endpoint}`,
            {
                credentials: "include",

                headers:
                {
                    "Content-Type": "application/json"
                },

                ...options
            }
        );

    const data = await response.json();

    if (!response.ok)
    {
        throw new Error(
            data.message
            || `API Error: ${response.status}`
        );
    }

    return data;
}