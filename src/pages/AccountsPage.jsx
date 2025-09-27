import React from 'react'
import { useOutletContext } from 'react-router-dom'

function AccountsPage() {
  const [accounts, setAccounts] = useOutletContext()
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

export default AccountsPage