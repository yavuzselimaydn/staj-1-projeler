import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowLeft,
  AtSign,
  Calendar,
  Globe,
  Mail,
  MessageSquare,
  Search,
  User,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { queryKeys } from '@/constants/queryKeys'
import { adminApi } from '@/services/adminApi'

interface Contact {
  id: number
  fullName: string
  email: string
  message: string
  ipAddress: string
  createdAt: string
}

export const MessagesPage = () => {
  const { data: contacts = [] } = useQuery<Contact[]>({
    queryKey: queryKeys.messages,
    queryFn: () => adminApi.fetchMessages(),
  })

  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredContacts = useMemo(() => {
    if (!searchQuery) return contacts
    const query = searchQuery.toLowerCase()
    return contacts.filter((contact) => {
      const name = contact.fullName.toLowerCase()
      const email = contact.email.toLowerCase()
      const message = contact.message.toLowerCase()
      return name.includes(query) || email.includes(query) || message.includes(query)
    })
  }, [contacts, searchQuery])

  const selectedContact = contacts.find((c) => c.id === selectedId) || null

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Unknown date'
    try {
      const date = new Date(dateStr.replace(' ', 'T'))
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date)
    } catch {
      return dateStr
    }
  }

  const getInitials = (name: string) => {
    if (!name) return '??'
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-6 rounded-2xl border border-blue-100/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Mail className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
            <p className="text-sm text-gray-600">
              {contacts.length} {contacts.length === 1 ? 'message' : 'messages'} from customers
            </p>
          </div>
        </div>
        <div className="relative w-full sm:w-auto">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full sm:w-80 pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm transition-all placeholder:text-gray-400"
            placeholder="Search by name, email or message..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-280px)]">
        <Card className={`w-full md:w-96 flex flex-col overflow-hidden border border-gray-200 shadow-sm ${selectedContact ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100/50">
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
              <MessageSquare size={16} className="text-indigo-600" />
              All Messages ({filteredContacts.length})
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredContacts.length > 0 ? (
              filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => setSelectedId(contact.id)}
                  className={`p-4 border-b border-gray-50 cursor-pointer transition-all hover:bg-gray-50 group ${
                    selectedId === contact.id ? 'bg-indigo-50/60 border-l-4 border-l-indigo-500' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md">
                      {getInitials(contact.fullName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-gray-900 text-sm">{contact.fullName}</h4>
                        <span className="text-xs text-gray-500 ml-2 shrink-0">{formatDate(contact.createdAt)}</span>
                      </div>
                      <p className="text-xs text-indigo-600 flex items-center gap-1 truncate">
                        <AtSign size={12} />
                        {contact.email}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-400 text-sm">
                <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
                <p className="font-medium text-gray-600">No messages found</p>
                <p className="text-xs mt-1">Try adjusting your search</p>
              </div>
            )}
        </div>
        </Card>

        <Card className={`flex-1 flex flex-col overflow-hidden border border-gray-200 shadow-sm ${!selectedContact ? 'hidden md:flex' : 'flex'}`}>
          {selectedContact ? (
            <>
              <div className="h-16 border-b border-gray-100 flex justify-between items-center px-6 bg-white shrink-0">
                <button
                  onClick={() => setSelectedId(null)}
                  className="md:hidden mr-2 text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User size={16} />
                  <span className="font-medium">Contact Details</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-3xl mx-auto">
                  <div className="flex items-start gap-6 mb-8 pb-8 border-b border-gray-200">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                      {getInitials(selectedContact.fullName)}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedContact.fullName}</h2>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-gray-600">
                          <AtSign size={16} className="text-indigo-500" />
                          <a href={`mailto:${selectedContact.email}`} className="hover:text-indigo-600 transition-colors">
                            {selectedContact.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar size={16} className="text-indigo-500" />
                          <span>{formatDate(selectedContact.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Globe size={16} className="text-indigo-500" />
                          <span className="font-mono text-sm">{selectedContact.ipAddress}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                      <MessageSquare size={16} className="text-indigo-600" />
                      Message Content
                    </h3>
                    <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{selectedContact.message}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-12">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
                <Mail size={48} className="text-indigo-500" />
              </div>
              <p className="font-bold text-xl text-gray-900 mb-2">No Message Selected</p>
              <p className="text-sm text-gray-500 text-center max-w-md">
                Select a message from the list to view its details and content
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
