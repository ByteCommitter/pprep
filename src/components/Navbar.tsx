"use client"

import Link from 'next/link'
import { useUser } from '@/lib/hooks/useUser'
import { Loader2 } from 'lucide-react'

export function Navbar() {
  const { user, profile, loading, signOut } = useUser()

  if (loading) {
    return (
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <div className="text-xl font-bold">PlacementPrep</div>
          <div>
            <Loader2 className="h-5 w-5 animate-spin text-slate-600" />
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold">
            PlacementPrep
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link href="/videos" className="text-slate-700 hover:text-slate-900">
              Videos
            </Link>
            <Link href="/companies" className="text-slate-700 hover:text-slate-900">
              Companies
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user && profile ? (
              <>
                <div className="text-sm">
                  <span className="font-semibold">{profile.karma_points}</span> Karma
                </div>
                <span className="text-sm text-gray-600">{profile.email}</span>
                {profile.is_admin && (
                  <Link href="/admin" className="text-sm text-blue-600">
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm hover:bg-slate-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm">
                  Login
                </Link>
                <Link href="/auth/signup" className="rounded-full bg-sky-600 px-3 py-1 text-sm text-white hover:bg-sky-700">
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
