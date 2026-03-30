'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2, Edit2, Mail, Phone, Building2, MapPin, FileText } from 'lucide-react'

interface Client {
  id: string
  name: string
  email: string
  phone: string
  company: string
  address?: string
  city?: string
  state?: string
  notes?: string
  created_at: string
}

interface ClientCardProps {
  client: Client
  onEdit: () => void
  onDelete: () => void
}

export default function ClientCard({ client, onEdit, onDelete }: ClientCardProps) {
  const createdDate = new Date(client.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate text-base sm:text-lg">
              {client.name}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Added {createdDate}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground min-w-0">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{client.email}</span>
          </div>
          {client.phone && (
            <div className="flex items-center gap-2 text-muted-foreground min-w-0">
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{client.phone}</span>
            </div>
          )}
          {client.company && (
            <div className="flex items-center gap-2 text-muted-foreground min-w-0">
              <Building2 className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{client.company}</span>
            </div>
          )}
          {client.address && (
            <div className="flex items-start gap-2 text-muted-foreground min-w-0">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="truncate text-xs leading-snug">
                {[client.address, client.city, client.state]
                  .filter(Boolean)
                  .join(', ')}
              </span>
            </div>
          )}
          {client.notes && (
            <div className="flex items-start gap-2 text-muted-foreground min-w-0">
              <FileText className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="truncate text-xs">{client.notes.substring(0, 50)}...</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
            className="flex-1"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Edit</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onDelete}
            className="flex-1 text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </div>
    </Card>
  )
}
