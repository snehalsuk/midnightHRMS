
import React, { useState, useMemo } from 'react';
import { Task } from '../types';

interface ColumnProps {
  title: string;
  icon: string;
  color: string;
  tasks: Task[];
  toggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  getPriorityColor: (p: string) => string;
  isOverdue: (d: string, s: string) => boolean;
}

const TaskCard = ({ task, toggleStatus, onEdit, colorClass, overdue }: any) => (
  <div 
    onClick={onEdit}
    className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-5 rounded-3xl group hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer animate-fade-in mb-4"
  >
    <div className="flex items-start justify-between mb-3">
      <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${colorClass}`}>
        {task.priority}
      </span>
      <button 
        onClick={(e) => { e.stopPropagation(); toggleStatus(task.id); }}
        className="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-emerald-500 hover:border-emerald-500 transition-all active:scale-90"
      >
        <i className={`fas ${task.status === 'Completed' ? 'fa-check-double text-emerald-500' : 'fa-check'}`}></i>
      </button>
    </div>
    <h4 className={`font-bold text-slate-800 dark:text-white mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${task.status === 'Completed' ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
      {task.title}
    </h4>
    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">
      {task.description}
    </p>
    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50 dark:border-slate-700">
      <div className="flex items-center gap-2">
        <img src={`https://ui-avatars.com/api/?name=${task.assignee}&background=6366f1&color=fff`} className="w-6 h-6 rounded-lg" alt="" />
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{task.assignee}</span>
      </div>
      <div className={`flex items-center gap-1.5 ${overdue ? 'text-red-500' : 'text-slate-400 dark:text-slate-500'}`}>
        <i className={`${overdue ? 'fas fa-exclamation-triangle animate-pulse' : 'far fa-calendar'} text-[10px]`}></i>
        <span className="text-[10px] font-black uppercase">
          {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </div>
  </div>
);

const TaskColumn: React.FC<ColumnProps> = ({ title, icon, color, tasks, toggleStatus, onEdit, getPriorityColor, isOverdue }) => (
  <div className="bg-slate-100/50 dark:bg-slate-900/50 p-5 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col min-h-[200px] md:min-h-[500px]">
    <div className="flex items-center justify-between mb-6 px-2">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 ${color} rounded-full shadow-sm`}></div>
        <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-widest text-[11px]">{title}</h3>
      </div>
      <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-xl text-[10px] font-black text-slate-500 dark:text-slate-400 shadow-sm border border-slate-100 dark:border-slate-700">{tasks.length}</span>
    </div>
    <div className="flex-1">
      {tasks.length > 0 ? tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          toggleStatus={toggleStatus} 
          onEdit={() => onEdit(task)}
          colorClass={getPriorityColor(task.priority)}
          overdue={isOverdue(task.dueDate, task.status)}
        />
      )) : (
        <div className="flex flex-col items-center justify-center py-20 text-slate-300 dark:text-slate-600 opacity-60">
          <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 shadow-sm">
            <i className={`fas fa-${icon} text-2xl`}></i>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest">No {title} Tasks</p>
        </div>
      )}
    </div>
  </div>
);

const Tasks: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Monthly Payroll Audit',
      description: 'Review and verify all bonus calculations for the current cycle. Cross-reference with attendance logs.',
      dueDate: '2024-03-25',
      priority: 'High',
      status: 'In Progress',
      assignee: 'Snehal'
    },
    {
      id: '2',
      title: 'System Security Patch',
      description: 'Coordinate with IT to apply latest security updates to the Frappe production instance.',
      dueDate: '2024-04-01',
      priority: 'High',
      status: 'Todo',
      assignee: 'Amit Patel'
    },
    {
      id: '3',
      title: 'New Hire Orientation',
      description: 'Prepare welcome kits and equipment for 3 new developers joining next Monday.',
      dueDate: '2024-03-20',
      priority: 'Medium',
      status: 'Todo',
      assignee: 'Priya Varma'
    }
  ]);

  const [formData, setFormData] = useState<Partial<Task>>({
    priority: 'Medium',
    status: 'Todo',
    assignee: 'Snehal'
  });

  const teamMembers = ['Snehal', 'Rahul Sharma', 'Priya Varma', 'Amit Patel', 'Jessica Chen'];

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            task.assignee.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesPriority && matchesSearch;
    });
  }, [tasks, priorityFilter, searchQuery]);

  const handleOpenModal = (task?: Task) => {
    if (task) {
      setEditingTask(task);
      setFormData(task);
    } else {
      setEditingTask(null);
      setFormData({
        priority: 'Medium',
        status: 'Todo',
        assignee: 'Snehal',
        dueDate: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...formData } as Task : t));
    } else {
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title || 'Untitled Task',
        description: formData.description || '',
        dueDate: formData.dueDate || new Date().toISOString().split('T')[0],
        priority: (formData.priority as any) || 'Medium',
        status: (formData.status as any) || 'Todo',
        assignee: formData.assignee || 'Snehal'
      };
      setTasks([newTask, ...tasks]);
    }
    setIsModalOpen(false);
  };

  const deleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task permanently?')) {
      setTasks(tasks.filter(t => t.id !== id));
      setIsModalOpen(false);
    }
  };

  const toggleStatus = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextStatus: Task['status'] = t.status === 'Todo' ? 'In Progress' : t.status === 'In Progress' ? 'Completed' : 'Todo';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-rose-100 text-rose-600';
      case 'Medium': return 'bg-amber-100 text-amber-600';
      case 'Low': return 'bg-sky-100 text-sky-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const isOverdue = (date: string, status: string) => {
    if (status === 'Completed') return false;
    return new Date(date) < new Date();
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Workspace</h2>
          <p className="text-slate-500 font-medium max-w-md">Collaborate on team goals, track progress, and manage individual responsibilities.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="px-8 py-4 bg-blue-600 text-white font-black rounded-[1.5rem] shadow-2xl shadow-blue-500/30 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95 group"
        >
          <i className="fas fa-plus group-hover:rotate-90 transition-transform"></i>
          Create New Task
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Tasks</p>
          <p className="text-2xl font-black text-slate-900">{tasks.length}</p>
        </div>
        <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-100 shadow-sm">
          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Completed</p>
          <p className="text-2xl font-black text-emerald-700">{tasks.filter(t => t.status === 'Completed').length}</p>
        </div>
        <div className="bg-amber-50 p-5 rounded-3xl border border-amber-100 shadow-sm">
          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">In Progress</p>
          <p className="text-2xl font-black text-amber-700">{tasks.filter(t => t.status === 'In Progress').length}</p>
        </div>
        <div className="bg-rose-50 p-5 rounded-3xl border border-rose-100 shadow-sm">
          <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1">Overdue</p>
          <p className="text-2xl font-black text-rose-700">{tasks.filter(t => isOverdue(t.dueDate, t.status)).length}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative group">
          <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors"></i>
          <input 
            type="text" 
            placeholder="Search by task title or member..." 
            className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-14 pr-6 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto hide-scrollbar">
          {(['All', 'High', 'Medium', 'Low'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                priorityFilter === p 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TaskColumn 
          title="To Do" 
          icon="clipboard-list" 
          color="bg-slate-400" 
          tasks={filteredTasks.filter(t => t.status === 'Todo')} 
          toggleStatus={toggleStatus} 
          onEdit={handleOpenModal}
          getPriorityColor={getPriorityColor}
          isOverdue={isOverdue}
        />
        <TaskColumn 
          title="In Progress" 
          icon="rocket" 
          color="bg-blue-500" 
          tasks={filteredTasks.filter(t => t.status === 'In Progress')} 
          toggleStatus={toggleStatus} 
          onEdit={handleOpenModal}
          getPriorityColor={getPriorityColor}
          isOverdue={isOverdue}
        />
        <TaskColumn 
          title="Completed" 
          icon="check-double" 
          color="bg-emerald-500" 
          tasks={filteredTasks.filter(t => t.status === 'Completed')} 
          toggleStatus={toggleStatus} 
          onEdit={handleOpenModal}
          getPriorityColor={getPriorityColor}
          isOverdue={isOverdue}
        />
      </div>

      {/* Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-scale-up my-auto">
            <div className="p-10 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  {editingTask ? 'Task Details' : 'New Assignment'}
                </h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
                  {editingTask ? `Reference: #${editingTask.id}` : 'Create a team task'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {editingTask && (
                  <button onClick={() => deleteTask(editingTask.id)} className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-100 transition-colors flex items-center justify-center shadow-sm">
                    <i className="fas fa-trash-alt text-lg"></i>
                  </button>
                )}
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-2xl transition-colors flex items-center justify-center shadow-sm">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Task Title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Audit Payroll"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Context & Details</label>
                  <textarea 
                    rows={3}
                    placeholder="Describe the objective and expected outcomes..."
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 resize-none"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Target Date</label>
                    <input 
                      type="date" 
                      required
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800"
                      value={formData.dueDate || ''}
                      onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Priority Level</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800 appearance-none"
                        value={formData.priority || 'Medium'}
                        onChange={(e) => setFormData({...formData, priority: e.target.value as any})}
                      >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                      </select>
                      <i className="fas fa-chevron-down absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Team Member</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800 appearance-none"
                        value={formData.assignee || 'Snehal'}
                        onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                      >
                        {teamMembers.map(member => (
                          <option key={member} value={member}>{member}</option>
                        ))}
                      </select>
                      <i className="fas fa-user-plus absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Execution Status</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-800 appearance-none"
                        value={formData.status || 'Todo'}
                        onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                      >
                        <option value="Todo">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <i className="fas fa-tasks absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-6 bg-blue-600 text-white font-black text-lg rounded-3xl shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                {editingTask ? 'Update Task Record' : 'Commit Task'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
