import { motion } from 'framer-motion';
import {
  Users,
  FileText,
  TrendingUp,
  Eye,
  Clock,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Download,
  MoreVertical,
  Activity,
  Globe,
  Zap,
  Shield
} from 'lucide-react';
import {
  StatCard,
  DashboardCard,
  ActivityItem,
  ProgressBar,
  QuickActionButton,
  Badge,
  TableRow,
  TableCell,
  TableHeader
} from '../components/admin/DashboardComponents';
import Button from '../components/ui/Button';

const AdminDashboardPage = () => {
  // Sample data - replace with actual data from your backend
  const stats = [
    { icon: Users, label: 'Total Users', value: '2,543', change: '+12.5', trend: 'up' },
    { icon: FileText, label: 'Total Projects', value: '184', change: '+8.2', trend: 'up' },
    { icon: Eye, label: 'Page Views', value: '45.2K', change: '+23.1', trend: 'up' },
    { icon: TrendingUp, label: 'Conversion Rate', value: '3.24%', change: '-2.4', trend: 'down' },
  ];

  const recentActivities = [
    {
      icon: Users,
      title: 'New user registered',
      description: 'john.doe@example.com joined',
      time: '2 min ago',
      iconColor: 'indigo'
    },
    {
      icon: FileText,
      title: 'Project submitted',
      description: 'E-commerce Website - ABC Corp',
      time: '15 min ago',
      iconColor: 'green'
    },
    {
      icon: MessageSquare,
      title: 'New contact message',
      description: 'Inquiry about mobile app development',
      time: '1 hour ago',
      iconColor: 'blue'
    },
    {
      icon: Shield,
      title: 'Security update',
      description: 'System security patches applied',
      time: '3 hours ago',
      iconColor: 'orange'
    },
  ];

  const projectProgress = [
    { label: 'Mobile App Development', percentage: 75, color: 'indigo' },
    { label: 'Website Redesign', percentage: 45, color: 'green' },
    { label: 'API Integration', percentage: 90, color: 'blue' },
    { label: 'UI/UX Design', percentage: 60, color: 'orange' },
  ];

  const recentProjects = [
    { name: 'E-commerce Platform', client: 'TechCorp Inc.', status: 'In Progress', progress: 65 },
    { name: 'Mobile Banking App', client: 'FinanceHub', status: 'Review', progress: 90 },
    { name: 'Healthcare Portal', client: 'MedLife', status: 'Planning', progress: 25 },
    { name: 'Education Platform', client: 'EduTech', status: 'Completed', progress: 100 },
  ];

  const getStatusBadge = (status) => {
    const statusMap = {
      'In Progress': 'info',
      'Review': 'warning',
      'Planning': 'default',
      'Completed': 'success',
    };
    return <Badge variant={statusMap[status]}>{status}</Badge>;
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-slate-400">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
          <Button variant="primary" icon={Plus}>
            New Project
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analytics Chart Placeholder */}
        <DashboardCard title="Analytics Overview" className="lg:col-span-2">
          <div className="h-80 flex items-center justify-center bg-slate-950/50 rounded-xl border border-white/5">
            <div className="text-center">
              <Activity className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500">Chart visualization will be displayed here</p>
              <p className="text-slate-600 text-sm mt-2">Integrate Chart.js or Recharts library</p>
            </div>
          </div>
        </DashboardCard>

        {/* Recent Activity */}
        <DashboardCard title="Recent Activity">
          <div className="space-y-1 max-h-80 overflow-y-auto custom-scrollbar">
            {recentActivities.map((activity, index) => (
              <ActivityItem
                key={index}
                icon={activity.icon}
                title={activity.title}
                description={activity.description}
                time={activity.time}
                iconColor={activity.iconColor}
              />
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Quick Actions */}
      <DashboardCard title="Quick Actions">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          <QuickActionButton icon={Users} label="Add User" color="indigo" />
          <QuickActionButton icon={FileText} label="New Project" color="green" />
          <QuickActionButton icon={Globe} label="Deploy" color="blue" />
          <QuickActionButton icon={Shield} label="Security" color="orange" />
          <QuickActionButton icon={Zap} label="Optimize" color="indigo" />
          <QuickActionButton icon={Clock} label="Schedule" color="green" />
        </div>
      </DashboardCard>

      {/* Project Progress and Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress */}
        <DashboardCard title="Active Projects Progress">
          <div className="space-y-6">
            {projectProgress.map((project, index) => (
              <ProgressBar
                key={index}
                label={project.label}
                percentage={project.percentage}
                color={project.color}
              />
            ))}
          </div>
        </DashboardCard>

        {/* Recent Projects Table */}
        <DashboardCard 
          title="Recent Projects"
          action={
            <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              View All
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <TableHeader>Project</TableHeader>
                  <TableHeader>Client</TableHeader>
                  <TableHeader>Status</TableHeader>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((project, index) => (
                  <TableRow key={index}>
                    <TableCell className="text-white font-medium">
                      {project.name}
                    </TableCell>
                    <TableCell className="text-slate-400">
                      {project.client}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(project.status)}
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>
      </div>

      {/* Performance Metrics */}
      <DashboardCard title="Performance Metrics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-slate-950/50 rounded-xl border border-white/5">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500/20 rounded-lg mb-3">
              <Clock className="w-6 h-6 text-indigo-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">98.5%</p>
            <p className="text-sm text-slate-400">Uptime</p>
          </div>
          <div className="text-center p-6 bg-slate-950/50 rounded-xl border border-white/5">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-lg mb-3">
              <Zap className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">1.2s</p>
            <p className="text-sm text-slate-400">Avg Load Time</p>
          </div>
          <div className="text-center p-6 bg-slate-950/50 rounded-xl border border-white/5">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-lg mb-3">
              <Globe className="w-6 h-6 text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">156</p>
            <p className="text-sm text-slate-400">Countries</p>
          </div>
          <div className="text-center p-6 bg-slate-950/50 rounded-xl border border-white/5">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-500/20 rounded-lg mb-3">
              <Shield className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">100%</p>
            <p className="text-sm text-slate-400">Security Score</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
};

export default AdminDashboardPage;
