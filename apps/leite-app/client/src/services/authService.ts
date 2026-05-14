import Cookies from "js-cookie";

export const COOKIE_NAME = "leite_app_auth_key";

export async function openCookieAuthPromp()
{
    const currentValue = Cookies.get(COOKIE_NAME);

    const authKey = window.prompt(
        "Digite a chave de autenticação:",
        currentValue || ""
    );

    if(authKey == null) return false;

    const result = true;

    if(!result) return false;

    Cookies.set(
        COOKIE_NAME,
        authKey,
        {
            expires: 30
        }
    );

    return true;
}