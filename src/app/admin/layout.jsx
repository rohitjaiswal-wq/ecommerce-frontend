import AdminSidebar from "@/components/admin/AdminSidebar"

export default function AdminLayout({
  children
}) {
  return (
  <div className="min-h-screen bg-[#0a0a0a] flex">
           <aside className="fixed top-0 left-0 h-screen w-52 bg-[#0d0d0d] border-r border-gray-800 flex flex-col z-40 overflow-y-auto">
      <AdminSidebar />
      </aside>

        <main className="ml-52 flex-1 min-h-screen overflow-y-auto p-8 text-white">
        {children}
      </main>
    </div>
  )
}

