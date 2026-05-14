import path from "path";

export const SITE_ROOT_PATH = path.join(
    process.cwd(),
    "..",
    "..",
    ".."
);

export const STORAGE_PATH = path.join(
    SITE_ROOT_PATH,
    "storage"
);

export const ORDERS_FILE_PATH = path.join(
    STORAGE_PATH,
    "orders.json"
);