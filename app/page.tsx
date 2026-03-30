'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import ClientsGrid from '@/components/clients-grid'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import ClientForm from '@/components/client-form'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

export default function Home() {
  const [showForm, setShowForm] = useState(false)
  const [clients, setClients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const supabase = createClient()

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setClients(data || [])
    } catch (error) {
      console.error('Error fetching clients:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddClient = async (formData: any) => {
    try {
      const { error } = await supabase.from('clients').insert([formData])

      if (error) throw error
      setShowForm(false)
      await fetchClients()
    } catch (error) {
      console.error('Error adding client:', error)
    }
  }

  const handleDeleteClient = async (id: string) => {
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchClients()
    } catch (error) {
      console.error('Error deleting client:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Client Management
            </h1>
            <p className="mt-2 text-muted-foreground">
              Organize and manage all your clients in one place
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            size="lg"
            className="w-full sm:w-auto"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Client
          </Button>
        </div>

        {/* Clients Grid */}
        <ClientsGrid
          clients={clients}
          loading={loading}
          onDelete={handleDeleteClient}
          onRefresh={fetchClients}
        />
      </div>

      {/* Add Client Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Client</DialogTitle>
            <DialogDescription>
              Create a new client entry with contact and location information.
            </DialogDescription>
          </DialogHeader>
          <ClientForm onSubmit={handleAddClient} onClose={() => setShowForm(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
