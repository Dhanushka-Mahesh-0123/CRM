import React, { useEffect, useState } from 'react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FolderKanban, CheckSquare, TrendingUp, ShoppingBag, ExternalLink, ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { ComanyProductService } from '../../../services/ComanyProductService';
import { customerService } from '../../../services/CustomerService';
import { useAuth } from '../../../contexts/useAuth';

const Dashboard = () => {
  const [currentProductPage, setCurrentProductPage] = useState(0);
  const [currentProjectPage, setCurrentProjectPage] = useState(0);
  const [ allProjects, setAllProjects ] = useState([]);
  const {user} = useAuth();

  const fetchCustomerDashboardProjects = async () => {
      try {
        const data = await customerService.getCustomerDashboardProjectDetails(user?.id);
        setAllProjects(data.customerDashboardData);
      } catch (error) {
        console.error("Error fetching customer projects:", error);
      }
    };
  
    useEffect(() => {
      fetchCustomerDashboardProjects();
    }, [user?.id]);


  // // All projects with timeline data
  // const allProjects = [
  //   {
  //     id: 1,
  //     name: 'E-commerce Website',
  //     status: 'In Progress',
  //     progress: 78,
  //     startDate: '2024-01-15',
  //     dueDate: '2024-12-20',
  //     tasks: { completed: 45, total: 57 },
  //     color: 'blue'
  //   },
  //   {
  //     id: 2,
  //     name: 'Mobile App Development',
  //     status: 'In Progress',
  //     progress: 64,
  //     startDate: '2024-02-01',
  //     dueDate: '2024-11-30',
  //     tasks: { completed: 32, total: 50 },
  //     color: 'purple'
  //   },
  //   {
  //     id: 3,
  //     name: 'Brand Redesign',
  //     status: 'In Progress',
  //     progress: 77,
  //     startDate: '2024-03-10',
  //     dueDate: '2024-10-25',
  //     tasks: { completed: 28, total: 36 },
  //     color: 'green'
  //   },
  //   {
  //     id: 4,
  //     name: 'Marketing Campaign',
  //     status: 'In Progress',
  //     progress: 60,
  //     startDate: '2024-04-05',
  //     dueDate: '2024-11-15',
  //     tasks: { completed: 15, total: 25 },
  //     color: 'orange'
  //   },
  //   {
  //     id: 5,
  //     name: 'CRM Integration',
  //     status: 'In Progress',
  //     progress: 71,
  //     startDate: '2024-02-20',
  //     dueDate: '2024-12-10',
  //     tasks: { completed: 38, total: 53 },
  //     color: 'pink'
  //   },
  //   {
  //     id: 6,
  //     name: 'Website Maintenance',
  //     status: 'In Progress',
  //     progress: 78,
  //     startDate: '2024-03-15',
  //     dueDate: '2024-10-30',
  //     tasks: { completed: 22, total: 28 },
  //     color: 'indigo'
  //   },
  //   {
  //     id: 7,
  //     name: 'API Development',
  //     status: 'In Progress',
  //     progress: 55,
  //     startDate: '2024-05-01',
  //     dueDate: '2024-12-15',
  //     tasks: { completed: 18, total: 33 },
  //     color: 'red'
  //   },
  //   {
  //     id: 8,
  //     name: 'Security Audit',
  //     status: 'In Progress',
  //     progress: 45,
  //     startDate: '2024-06-10',
  //     dueDate: '2024-11-20',
  //     tasks: { completed: 12, total: 27 },
  //     color: 'teal'
  //   }
  // ];

  const [allProducts, setAllProducts] = useState([]);

  // Fetch products from the API
  const fetchProducts = async () => {
    try {
      const response = await ComanyProductService.companyActiveProjectList();
      setAllProducts(response.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // console.log(allProducts);

  // Stats data
  const stats = {
    totalProjects: allProjects.length,
    totalTasks: allProjects.reduce((sum, p) => sum + p.total_tasks, 0)
  };

  const productsPerPage = 4; 
  const projectsPerPage = 4;
  const totalProductPages = Math.ceil(allProducts.length / productsPerPage);
  const totalProjectPages = Math.ceil(allProjects.length / projectsPerPage);

  const currentProducts = allProducts.slice(
    currentProductPage * productsPerPage,
    (currentProductPage + 1) * productsPerPage
  );

  const currentProjects = allProjects.slice(
    currentProjectPage * projectsPerPage,
    (currentProjectPage + 1) * projectsPerPage
  );

  const openProductLink = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-600' },
      purple: { bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-600' },
      green: { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-600' },
      orange: { bg: 'bg-orange-500', light: 'bg-orange-100', text: 'text-orange-600' },
      pink: { bg: 'bg-pink-500', light: 'bg-pink-100', text: 'text-pink-600' },
      indigo: { bg: 'bg-indigo-500', light: 'bg-indigo-100', text: 'text-indigo-600' },
      red: { bg: 'bg-red-500', light: 'bg-red-100', text: 'text-red-600' },
      teal: { bg: 'bg-teal-500', light: 'bg-teal-100', text: 'text-teal-600' }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Customer Dashboard</h1>
          <p className="text-gray-600">Track your projects, tasks, and products in one place.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
          {/* Total Projects */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Projects</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalProjects}</p>
                <p className="text-xs text-blue-600 mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {allProjects.filter(p => p.status === 'In Progress').length} active projects
                </p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <FolderKanban className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Total Tasks */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalTasks}</p>
                <p className="text-xs text-orange-600 mt-2 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  Across all projects
                </p>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg">
                <CheckSquare className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Project Task Progress Chart */}
        {/* <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Project Task Progress</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={projectTaskData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="project" type="category" width={150} stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="completed" fill="#10b981" name="Completed Tasks" radius={[0, 8, 8, 0]} />
              <Bar dataKey="pending" fill="#f59e0b" name="Pending Tasks" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div> */}

        {/* Current Projects with Pagination */}
        {/* <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Current Projects</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentProjectPage(Math.max(0, currentProjectPage - 1))}
                disabled={currentProjectPage === 0}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-gray-600">
                Page {currentProjectPage + 1} of {totalProjectPages}
              </span>
              <button
                onClick={() => setCurrentProjectPage(Math.min(totalProjectPages - 1, currentProjectPage + 1))}
                disabled={currentProjectPage === totalProjectPages - 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentProjects.map((project) => {
              const colorClasses = getColorClasses(project.color);
              return (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 flex-1">{project.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${colorClasses.light} ${colorClasses.text} font-medium`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${colorClasses.bg}`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Tasks:</span>
                      <span className="font-semibold text-gray-900">
                        {project.tasks.completed}/{project.tasks.total}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Start Date:</span>
                      <span className="text-gray-900">{formatDate(project.startDate)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Due Date:</span>
                      <span className="text-gray-900">{formatDate(project.dueDate)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div> */}

        {/* Project Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Calendar className="w-6 h-6 mr-2 text-blue-600" />
            Project Timeline
          </h2>
          <div className="space-y-6">
            {allProjects.map((project, index) => {
              const colorClasses = getColorClasses(project.color);
              return (
                <div key={project.id} className="relative">
                  <div className="flex items-start space-x-4">
                    {/* Timeline dot and line */}
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${colorClasses.bg} border-4 border-white shadow`}></div>
                      {index < allProjects.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-300 mt-2" style={{ minHeight: '60px' }}></div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pb-6">
                      <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{project.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${colorClasses.light} ${colorClasses.text} font-medium mt-2 sm:mt-0 inline-block w-fit`}>
                            {project.progress}% Complete
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1 text-green-600" />
                            <span>Start: {formatDate(project.startDate)}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1 text-red-600" />
                            <span>Due: {formatDate(project.dueDate)}</span>
                          </div>
                          <div className="flex items-center">
                            <CheckSquare className="w-4 h-4 mr-1 text-blue-600" />
                            <span>{project.complete_tasks}/{project.total_tasks} Tasks</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Products Section with Pagination */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <ShoppingBag className="w-6 h-6 mr-2 text-blue-600" />
              Shop Products
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentProductPage(Math.max(0, currentProductPage - 1))}
                disabled={currentProductPage === 0}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-gray-600">
                Page {currentProductPage + 1} of {totalProductPages}
              </span>
              <button
                onClick={() => setCurrentProductPage(Math.min(totalProductPages - 1, currentProductPage + 1))}
                disabled={currentProductPage === totalProductPages - 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentProducts.map((product) => (
              <div 
                key={product.id}
                onClick={() => openProductLink(product.link)}
                className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group"
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-blue-600">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">ID: {product.id}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 flex-shrink-0 ml-2" />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    {/* <p className="text-sm font-bold text-blue-600">{product.description}</p> */}
                    <p className="text-xs text-gray-600">availability: {product.availability}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;