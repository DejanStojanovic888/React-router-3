import { useNavigate } from "react-router-dom"
import { useOutletContext } from "react-router-dom"
import { useState } from "react"

function AddAccountPage() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [city, setCity] = useState("")
    const [accounts, setAccounts] = useOutletContext()
    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()
        setAccounts(prevAccounts => {
            return [...prevAccounts, {
                id: crypto.randomUUID(),
                name: name,
                email: email,
                phone: phone,
                city: city
            }]
        })
        navigate("/")

        // setAccounts([...accounts, {
        //     id: crypto.randomUUID(),
        //     name,
        //     email,
        //     phone,
        //     city 
        // }])
    }
    return (
        <div>
            <div className="container">
                <div className="row">
                    <h1 className="display-4">Add New Account</h1>
                    <div className="col-8 offset-2">
                        <form onSubmit={handleSubmit}>
                            <input value={name} onChange={e => setName(e.target.value)} type="text" placeholder="name" className="form-control mb-3" />
                            <input value={email} onChange={e => setEmail(e.target.value)} type="text" placeholder="email" className="form-control mb-3" />
                            <input value={phone} onChange={e => setPhone(e.target.value)} type="text" placeholder="phone" className="form-control mb-3" />
                            <input value={city} onChange={e => setCity(e.target.value)} type="text" placeholder="city" className="form-control mb-3" />
                            <button className="btn btn-primary form-control">Save</button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddAccountPage
