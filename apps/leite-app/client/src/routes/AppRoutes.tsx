import
{
    BrowserRouter,
    Routes,
    Route
}
from "react-router-dom";

import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import OrderPage from "../pages/OrderPage";
import NewOrderPage from "../pages/NewOrderPage";

export default function AppRoutes()
{
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />}/>
                <Route path="/orders/:id" element={<OrderPage />}/>
                <Route path="/newOrder" element={<NewOrderPage />}/>
                <Route path="*" element={<NotFoundPage />}/>
            </Routes>
        </BrowserRouter>
    );
}