import React from 'react'
import { useOutletContext, Link } from 'react-router-dom'


function EditPage() {
    const [accounts, setAccounts] = useOutletContext()
    function deleteAccount(id) {
        setAccounts(prevAccounts => {
            return prevAccounts.filter(acc => acc.id !== id)
        })
    }
    return (
        <div>
            <div className="container">
                <h1 className="display-4">All Accounts</h1>
                <div className="row">
                    <div className="col-10 offset-1">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>City</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {accounts.map((account) => {
                                    return (
                                        <tr key={account.id}>
                                            <td>{account.name}</td>
                                            <td>{account.email}</td>
                                            <td>{account.phone}</td>
                                            <td>{account.city}</td>
                                            <td>
                                                <button onClick={() => deleteAccount(account.id)} className='btn btn-danger btn-sm'>Delete</button>
                                                <Link to='/edit-one' state={{id: account.id}} className='btn btn-warning btn-sm ms-3'>Edit</Link>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditPage
