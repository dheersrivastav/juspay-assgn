import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  ArrowUpDown, 
  MoreHorizontal,
  Trash2,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { allOrders } from '../data/mockData';
import { cn } from '../utils/cn';

const OrdersList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const itemsPerPage = 10;

  const filteredAndSortedOrders = useMemo(() => {
    let filtered = allOrders.filter(order =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortField) {
      filtered.sort((a, b) => {
        let aValue = a[sortField as keyof typeof a];
        let bValue = b[sortField as keyof typeof a];
        
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = (bValue as string).toLowerCase();
        }
        
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [searchQuery, sortField, sortDirection]);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedOrders.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedOrders, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedOrders.length / itemsPerPage);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectRow = (orderId: string) => {
    setSelectedRows(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === paginatedOrders.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedOrders.map(order => order.id));
    }
  };

  const getStatusDot = (status: string) => {
    const statusClasses = {
      'in-progress': 'status-dot status-in-progress',
      'complete': 'status-dot status-complete',
      'pending': 'status-dot status-pending',
      'approved': 'status-dot status-approved',
      'rejected': 'status-dot status-rejected'
    };
    return <div className={statusClasses[status as keyof typeof statusClasses] || 'status-dot bg-gray-500'} />;
  };

  const columns = [
    {
      key: 'select',
      label: '',
      render: (value: any, row: any) => (
        <input
          type="checkbox"
          checked={selectedRows.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
          className="rounded border-gray-300"
        />
      )
    },
    {
      key: 'id',
      label: 'Order ID',
      render: (value: string) => (
        <span className="font-medium text-primary">#{value}</span>
      )
    },
    {
      key: 'user',
      label: 'User',
      render: (value: any) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-gray-600">
              {value.name.charAt(0)}
            </span>
          </div>
          <span className="font-medium">{value.name}</span>
        </div>
      )
    },
    {
      key: 'project',
      label: 'Project',
      render: (value: string) => <span>{value}</span>
    },
    {
      key: 'address',
      label: 'Address',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <span>{value}</span>
          {value.includes('Olivette') && (
            <Trash2 className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          {getStatusDot(value)}
          <span className="capitalize">{value.replace('-', ' ')}</span>
          {value === 'rejected' && (
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      )
    }
  ];

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">Order List</h1>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-md border border-border hover:bg-accent">
            <Filter className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-md border border-border hover:bg-accent">
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 w-full bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedOrders.length && paginatedOrders.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                {columns.slice(1).map((column) => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/70"
                    onClick={() => column.key !== 'user' && column.key !== 'address' && column.key !== 'date' && column.key !== 'status' && handleSort(column.key)}
                  >
                    <div className="flex items-center gap-1">
                      {column.label}
                      {sortField === column.key && (
                        <ArrowUpDown className="w-3 h-3" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedOrders.map((order, index) => (
                <tr key={`${order.id}-${index}`} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(order.id)}
                      onChange={() => handleSelectRow(order.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  {columns.slice(1).map((column) => (
                    <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {column.render ? column.render(order[column.key as keyof typeof order], order) : String(order[column.key as keyof typeof order])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedOrders.length)} of {filteredAndSortedOrders.length} results
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-md border border-border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  currentPage === page
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent'
                )}
              >
                {page}
              </button>
            );
          })}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-md border border-border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrdersList;
