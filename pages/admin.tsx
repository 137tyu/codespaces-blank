import NavBar from '../components/NavBar'

export default function Admin() {
  return (
    <div>
      <NavBar />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-muted">Manage users, plans, and analytics.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow rounded-lg p-6">Users</div>
          <div className="bg-white shadow rounded-lg p-6">Plans</div>
        </div>
      </div>
    </div>
  )
}
