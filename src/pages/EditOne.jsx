import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom'

function EditOne() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [city, setCity] = useState("")
    const [accounts, setAccounts] = useOutletContext()
    const navigate = useNavigate()

    const location = useLocation()
    const {id} = location.state;


    const handleSubmit = e => {
        e.preventDefault()
        const updatedAccount = {
            id,
            name,
            email,
            phone,
            city
        }
        const updatedAccounts = accounts.map(acc => acc.id === id ? updatedAccount : acc)
        setAccounts(updatedAccounts)
        // setAccounts(prevAccounts => {
        //     return [...prevAccounts.filter(acc => acc.id !== id), updatedAccount]
        // })
        navigate("/")
    }

    useEffect(() => {
        const account = accounts.find(acc => acc.id === id)
        setName(account.name)
        setEmail(account.email)
        setPhone(account.phone)
        setCity(account.city)
    }, [id, accounts])

    return (
        <div>
            <div className="container">
                <div className="row">
                    <h1 className="display-4">Edit Account</h1>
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

export default EditOne