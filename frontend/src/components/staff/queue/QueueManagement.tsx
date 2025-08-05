/**
 * @fileoverview Queue management interface for staff
 * @description Comprehensive queue management system allowing staff to view,
 * manage, and control the entire customer queue with real-time updates.
 */

import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  UserPlus,
  Play,
  Pause,
  XCircle,
  Edit,
  Phone,
  Mail,
  User,
  Calendar,
  RefreshCw,
  Search,
  Filter
} from 'lucide-react';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

/** Queue item data structure */
interface QueueItem {
  /** Unique queue item identifier */
  id: string;
  /** Ticket number for customer reference */
  ticketNumber: string;
  /** Customer's full name */
  name: string;
  /** Customer's phone number */
  phone: string;
  /** Customer's email address (optional) */
  email?: string;
  /** Type of service requested */
  service: string;
  /** Scheduled appointment time (optional) */
  appointmentTime?: string;
  /** Current wait time in minutes */
  waitTime: number;
  /** Current status in the queue */
  status: 'waiting' | 'serving' | 'delayed' | 'no-show';
  /** Whether customer is a walk-in */
  isWalkIn: boolean;
  /** Priority level for service */
  priority: 'normal' | 'urgent';
}

// Mock queue data for demonstration
const mockQueueData: QueueItem[] = [
  {
    id: '1',
    ticketNumber: 'A001',
    name: 'John Doe',
    phone: '+1 (555) 123-4567',
    email: 'john.doe@email.com',
    service: 'Tax Consultation',
    appointmentTime: '10:00 AM',
    waitTime: 15,
    status: 'serving',
    isWalkIn: false,
    priority: 'normal'
  },
  {
    id: '2',
    ticketNumber: 'A002',
    name: 'Jane Smith',
    phone: '+1 (555) 987-6543',
    service: 'License Renewal',
    appointmentTime: '10:30 AM',
    waitTime: 8,
    status: 'waiting',
    isWalkIn: false,
    priority: 'normal'
  },
  {
    id: '3',
    ticketNumber: 'W001',
    name: 'Robert Johnson',
    phone: '+1 (555) 456-7890',
    service: 'General Inquiry',
    waitTime: 25,
    status: 'waiting',
    isWalkIn: true,
    priority: 'normal'
  },
  {
    id: '4',
    ticketNumber: 'A003',
    name: 'Maria Garcia',
    phone: '+1 (555) 234-5678',
    service: 'Passport Application',
    appointmentTime: '11:00 AM',
    waitTime: 5,
    status: 'waiting',
    isWalkIn: false,
    priority: 'urgent'
  },
  {
    id: '5',
    ticketNumber: 'W002',
    name: 'David Kim',
    phone: '+1 (555) 345-6789',
    service: 'Document Processing',
    waitTime: 12,
    status: 'waiting',
    isWalkIn: true,
    priority: 'normal'
  }
];

/**
 * Queue management component for staff to manage the entire queue
 * 
 * Features:
 * - Complete queue overview with customer details
 * - Status management (waiting, serving, delayed, no-show)
 * - Walk-in customer addition
 * - Search and filtering capabilities
 * - Real-time queue statistics
 * - Priority customer handling
 * 
 * @returns Queue management interface
 */
export const QueueManagement: React.FC = () => {
  // Component state
  const [queueItems, setQueueItems] = useState<QueueItem[]>(mockQueueData);
  const [showAddWalkIn, setShowAddWalkIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'waiting' | 'serving' | 'delayed'>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Add walk-in form state
  const [walkInForm, setWalkInForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: ''
  });

  /**
   * Updates the status of a queue item
   * @param id - Queue item ID
   * @param newStatus - New status to set
   */
  const handleStatusChange = async (id: string, newStatus: QueueItem['status']) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setQueueItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
    setIsLoading(false);
  };

  /**
   * Adds a new walk-in customer to the queue
   */
  const handleAddWalkIn = async () => {
    if (!walkInForm.name.trim() || !walkInForm.phone.trim() || !walkInForm.service.trim()) {
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const newWalkIn: QueueItem = {
      id: Date.now().toString(),
      ticketNumber: `W${String(queueItems.filter(item => item.isWalkIn).length + 1).padStart(3, '0')}`,
      name: walkInForm.name.trim(),
      phone: walkInForm.phone.trim(),
      email: walkInForm.email.trim(),
      service: walkInForm.service.trim(),
      waitTime: 0,
      status: 'waiting',
      isWalkIn: true,
      priority: 'normal'
    };

    setQueueItems(prev => [...prev, newWalkIn]);
    setWalkInForm({ name: '', phone: '', email: '', service: '' });
    setShowAddWalkIn(false);
    setIsLoading(false);
  };

  /**
   * Removes a customer from the queue
   * @param id - Queue item ID to remove
   */
  const handleRemoveFromQueue = (id: string) => {
    setQueueItems(prev => prev.filter(item => item.id !== id));
  };

  /**
   * Marks a customer as served and removes them from queue
   * @param id - Queue item ID
   */
  const handleMarkAsServed = async (id: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Remove the person from the queue (they've been served)
    setQueueItems(prev => prev.filter(item => item.id !== id));
    setIsLoading(false);
  };

  /**
   * Gets CSS classes for status display
   * @param status - Queue item status
   * @returns CSS classes for status badge
   */
  const getStatusColor = (status: QueueItem['status']) => {
    switch (status) {
      case 'serving': return 'bg-blue-100 text-blue-800';
      case 'waiting': return 'bg-green-100 text-green-800';
      case 'delayed': return 'bg-yellow-100 text-yellow-800';
      case 'no-show': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  /**
   * Gets CSS classes for priority display
   * @param priority - Queue item priority
   * @returns CSS classes for priority indicator
   */
  const getPriorityColor = (priority: QueueItem['priority']) => {
    return priority === 'urgent' ? 'border-l-4 border-red-500' : 'border-l-4 border-gray-300';
  };

  // Filter queue items based on search and status filter
  const filteredQueue = queueItems.filter(item => {
    const searchLower = searchTerm.toLowerCase().trim();
    const matchesSearch = searchLower === '' || 
                         item.name.toLowerCase().includes(searchLower) ||
                         item.ticketNumber.toLowerCase().includes(searchLower) ||
                         item.service.toLowerCase().includes(searchLower);
    
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Queue Management</h1>
          <p className="text-gray-600 mt-1">Manage the entire queue and add walk-in customers</p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="flex items-center"
          >
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
          <Button
            variant="primary"
            onClick={() => setShowAddWalkIn(true)}
            className="flex items-center"
          >
            <UserPlus size={16} className="mr-2" />
            Add Walk-in
          </Button>
        </div>
      </div>

      {/* Queue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total in Queue</p>
              <p className="text-2xl font-bold text-gray-900">{queueItems.length}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Currently Serving</p>
              <p className="text-2xl font-bold text-gray-900">
                {queueItems.filter(item => item.status === 'serving').length}
              </p>
            </div>
            <Play className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Walk-ins Today</p>
              <p className="text-2xl font-bold text-gray-900">
                {queueItems.filter(item => item.isWalkIn).length}
              </p>
            </div>
            <UserPlus className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(queueItems.reduce((acc, item) => acc + item.waitTime, 0) / queueItems.length)}m
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search by name, ticket, or service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="waiting">Waiting</option>
              <option value="serving">Serving</option>
              <option value="delayed">Delayed</option>
            </select>
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredQueue.length} of {queueItems.length} customers
          </div>
        </div>
      </div>

      {/* Queue List */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Current Queue</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredQueue.map((item, index) => (
            <div key={item.id} className={`p-6 hover:bg-gray-50 ${getPriorityColor(item.priority)}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold">#{index + 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                      <span className="text-sm font-medium text-gray-500">
                        Ticket: {item.ticketNumber}
                      </span>
                      {item.isWalkIn && (
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                          Walk-in
                        </span>
                      )}
                      {item.priority === 'urgent' && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                          Urgent
                        </span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Phone size={14} className="mr-2" />
                        {item.phone}
                      </div>
                      {item.email && (
                        <div className="flex items-center">
                          <Mail size={14} className="mr-2" />
                          {item.email}
                        </div>
                      )}
                      <div className="flex items-center">
                        <User size={14} className="mr-2" />
                        {item.service}
                      </div>
                      {item.appointmentTime && (
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-2" />
                          {item.appointmentTime}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-4">
                        <span className={`
                          inline-flex px-2 py-1 text-xs font-medium rounded-full
                          ${getStatusColor(item.status)}
                        `}>
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                        <span className="text-sm text-gray-500">
                          Wait time: {item.waitTime}m
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  {item.status === 'waiting' && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleStatusChange(item.id, 'serving')}
                      className="flex items-center"
                    >
                      <Play size={14} className="mr-1" />
                      Serve
                    </Button>
                  )}
                  
                  {item.status === 'serving' && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleMarkAsServed(item.id)}
                      className="flex items-center bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle size={14} className="mr-1" />
                      Resolved
                    </Button>
                  )}
                  
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleStatusChange(item.id, 'delayed')}
                    className="flex items-center"
                  >
                    <Clock size={14} className="mr-1" />
                    Delay
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveFromQueue(item.id)}
                    className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                  >
                    <XCircle size={14} className="mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredQueue.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              <Users className="mx-auto h-12 w-12 mb-4" />
              <p>No customers in queue matching your criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Walk-in Modal */}
      {showAddWalkIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Walk-in Customer</h3>
            
            <div className="space-y-4">
              <Input
                id="walkInName"
                type="text"
                label="Full Name"
                value={walkInForm.name}
                onChange={(e) => setWalkInForm(prev => ({ ...prev, name: e.target.value }))}
                icon={<User size={20} />}
                required
                placeholder="Enter customer name"
              />
              
              <Input
                id="walkInPhone"
                type="tel"
                label="Phone Number"
                value={walkInForm.phone}
                onChange={(e) => setWalkInForm(prev => ({ ...prev, phone: e.target.value }))}
                icon={<Phone size={20} />}
                required
                placeholder="Enter phone number"
              />
              
              <Input
                id="walkInEmail"
                type="email"
                label="Email (Optional)"
                value={walkInForm.email}
                onChange={(e) => setWalkInForm(prev => ({ ...prev, email: e.target.value }))}
                icon={<Mail size={20} />}
                placeholder="Enter email address"
              />
              
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Service Required <span className="text-red-500">*</span>
                </label>
                <select
                  value={walkInForm.service}
                  onChange={(e) => setWalkInForm(prev => ({ ...prev, service: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a service...</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Document Processing">Document Processing</option>
                  <option value="Tax Consultation">Tax Consultation</option>
                  <option value="License Services">License Services</option>
                  <option value="Permit Application">Permit Application</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowAddWalkIn(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleAddWalkIn}
                isLoading={isLoading}
                className="flex-1"
                disabled={!walkInForm.name || !walkInForm.phone || !walkInForm.service}
              >
                Add to Queue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};