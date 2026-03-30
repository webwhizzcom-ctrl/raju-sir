'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import ClientCard from './client-card'

interface Client {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: string
  created_at: string
}

interface ClientsGridProps {
  clients: Client[]
  loading: boolean
  onDelete: (id: string) => Promise<void>
  onRefresh: () => Promise<void>
}

export default function ClientsGrid({ clients: initialClients, loading, onDelete, onRefresh }: ClientsGridProps) {
  const [filteredClients, setFilteredClients] = useState<Client[]>([])
  const [search, setSearch] = useState('')
  const [editingClient, setEditingClient] = useState<Client | null>(null)

  useEffect(() => {
    const filtered = initialClients.filter(
      (client) =>
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.email.toLowerCase().includes(search.toLowerCase()) ||
        client.company.toLowerCase().includes(search.toLowerCase())
    )
    setFilteredClients(filtered)
  }, [search, initialClients])

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="w-full relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Clients Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-muted-foreground">Loading clients...</div>
        </div>
      ) : filteredClients.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {search
              ? 'No clients match your search'
              : 'No clients yet. Add your first client to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={() => {
                setEditingClient(client)
              }}
              onDelete={() => onDelete(client.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
