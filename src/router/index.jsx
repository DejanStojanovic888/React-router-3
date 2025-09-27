
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AccountsPage from "../pages/AccountsPage";
import AddAccountPage from "../pages/AddAccountPage";
import EditPage from "../pages/EditPage";
import EditOne from "../pages/EditOne";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "",
                element: <AccountsPage />
            },
            {
                path: "add",
                element: <AddAccountPage />
            },
            {
                path: "edit",
                element: <EditPage />
            },
            {
                path: "edit-one",
                element: <EditOne />
            }
        ]
    },
    {
        path: "/admin",
        element: <div>Admin Page</div>,
        children: [
            {
                path: "dashboard",
                element: <div>Admin Dashboard</div>
            },
            {
                path: "settings",
                element: <div>Admin Settings</div>
            },
            {
                path: "profile",
                element: <div>Admin Profile</div>
            }
        ]
    }
])

export default router