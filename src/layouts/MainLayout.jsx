import { Outlet } from "react-router-dom"
import MainNavbar from "../components/MainNavbar"
import fake_data from "../fake_data.json"
import { useState } from "react"

console.log(fake_data)

function MainLayout() {
    const [accounts, setAccounts] = useState(fake_data) 
    return (
        <div>
            <MainNavbar />
            <Outlet context={[accounts, setAccounts]}/>
        </div>
    )
}

export default MainLayout
