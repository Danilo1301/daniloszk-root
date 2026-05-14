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

    console.log("1");

    const data = await response.json();

    console.log("2");

    if (!response.ok)
    {
        throw new Error(
            data.message
            || `API Error: ${response.status}`
        );
    }

    return data;
}