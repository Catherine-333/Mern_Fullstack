import { useEffect } from 'react'
import { FiMail, FiShield, FiUser } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useStudy } from '../context/StudyContext'

export default function AdminUsersPage() {
  const { usersList, refreshUsers } = useAuth()
  const { bookings } = useStudy()

  useEffect(() => {
    refreshUsers().catch(() => {})
  }, [refreshUsers])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Registered Users</h1>
        <p className="mt-1 text-sm text-slate-600">
          Directory of student and administrator accounts on StudySpace.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-bold">User</th>
                <th className="px-5 py-3.5 font-bold">Email</th>
                <th className="px-5 py-3.5 font-bold">Study Goal</th>
                <th className="px-5 py-3.5 font-bold">Role</th>
                <th className="px-5 py-3.5 font-bold">Bookings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usersList.map((u) => {
                const count = bookings.filter((b) => b.userId === u._id).length
                return (
                  <tr key={u._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1F3A] to-[#6D28D9] text-xs font-bold text-white">
                          {u.name?.charAt(0).toUpperCase()}
                        </span>
                        <span className="font-bold text-[#0B1F3A]">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <FiMail className="h-3.5 w-3.5 text-slate-400" />
                        {u.email}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{u.examGoal || 'General'}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          u.role === 'admin'
                            ? 'bg-purple-100 text-[#6D28D9]'
                            : 'bg-cyan-50 text-cyan-700'
                        }`}
                      >
                        {u.role === 'admin' ? <FiShield className="h-3 w-3" /> : <FiUser className="h-3 w-3" />}
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-[#0B1F3A]">{count}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
