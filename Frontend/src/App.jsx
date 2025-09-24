import React, { useState, useEffect } from 'react';
import { 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  BookOpen, 
  Bell, 
  Calendar,
  PieChart,
  BarChart3,
  Heart,
  Target,
  Filter,
  Search,
  Download,
  Settings,
  User,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Eye,
  MessageSquare,
  Activity,
  FileText,
  Shield,
  Zap
} from 'lucide-react';

const EduAlertSystem = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [userRole, setUserRole] = useState('mentor'); // mentor, admin, student

  // Sample data
  const studentsData = [
    {
      id: 'ST001',
      name: 'Arjun Kumar',
      branch: 'Computer Science',
      semester: '6th',
      attendance: 68,
      cgpa: 6.2,
      feeStatus: 'Pending',
      riskLevel: 'high',
      riskScore: 85,
      lastActivity: '2 days ago',
      issues: ['Low Attendance', 'Declining Grades', 'Fee Default'],
      interventions: [
        { date: '2024-09-20', action: 'Parent Called', by: 'Dr. Sharma', status: 'completed' },
        { date: '2024-09-22', action: 'Counseling Session', by: 'Prof. Gupta', status: 'scheduled' }
      ]
    },
    {
      id: 'ST002',
      name: 'Priya Patel',
      branch: 'Electronics',
      semester: '4th',
      attendance: 82,
      cgpa: 7.8,
      feeStatus: 'Paid',
      riskLevel: 'medium',
      riskScore: 45,
      lastActivity: '1 day ago',
      issues: ['Stress Indicators'],
      interventions: []
    },
    {
      id: 'ST003',
      name: 'Rahul Singh',
      branch: 'Mechanical',
      semester: '8th',
      attendance: 95,
      cgpa: 8.9,
      feeStatus: 'Paid',
      riskLevel: 'low',
      riskScore: 12,
      lastActivity: '3 hours ago',
      issues: [],
      interventions: []
    }
  ];

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'high': return <XCircle className="h-4 w-4" />;
      case 'medium': return <AlertCircle className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  // Navigation Component
  const Navigation = () => (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">EduAlert</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'dashboard' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveView('students')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'students' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Students
              </button>
              <button
                onClick={() => setActiveView('analytics')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'analytics' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Analytics
              </button>
              <button
                onClick={() => setActiveView('interventions')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'interventions' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Interventions
              </button>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="h-6 w-6 text-gray-400 hover:text-gray-600 cursor-pointer" />
            <div className="flex items-center space-x-2">
              <User className="h-8 w-8 text-gray-400" />
              <select 
                value={userRole} 
                onChange={(e) => setUserRole(e.target.value)}
                className="text-sm border-none focus:ring-0"
              >
                <option value="mentor">Mentor View</option>
                <option value="admin">Admin View</option>
                <option value="student">Student View</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Dashboard Overview Component
  const DashboardOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-gray-900">1,247</p>
            </div>
            <Users className="h-12 w-12 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Risk</p>
              <p className="text-3xl font-bold text-red-600">23</p>
            </div>
            <AlertTriangle className="h-12 w-12 text-red-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Medium Risk</p>
              <p className="text-3xl font-bold text-yellow-600">67</p>
            </div>
            <AlertCircle className="h-12 w-12 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Risk</p>
              <p className="text-3xl font-bold text-green-600">1,157</p>
            </div>
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {studentsData.filter(s => s.riskLevel === 'high').map(student => (
              <div key={student.id} className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg">
                <XCircle className="h-6 w-6 text-red-500" />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-600">{student.issues.join(', ')}</p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedStudent(student);
                    setActiveView('student-detail');
                  }}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">High Risk</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '18%'}}></div>
                </div>
                <span className="text-sm text-gray-900">1.8%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Medium Risk</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: '54%'}}></div>
                </div>
                <span className="text-sm text-gray-900">5.4%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Low Risk</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '93%'}}></div>
                </div>
                <span className="text-sm text-gray-900">92.8%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Students List Component
  const StudentsList = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Student Monitoring</h2>
          <div className="flex space-x-3">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search students..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CGPA</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {studentsData.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.branch} • {student.semester}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(student.riskLevel)}`}>
                      {getRiskIcon(student.riskLevel)}
                      <span className="capitalize">{student.riskLevel} ({student.riskScore})</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.attendance}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.cgpa}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      student.feeStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {student.feeStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button 
                      onClick={() => {
                        setSelectedStudent(student);
                        setActiveView('student-detail');
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
                      <MessageSquare className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Student Detail Component
  const StudentDetail = () => {
    if (!selectedStudent) return null;

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => setActiveView('students')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← Back to Students
            </button>
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                <Plus className="h-4 w-4 inline mr-2" />
                Add Intervention
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Student Overview */}
              <div className="border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h2>
                    <p className="text-gray-600">{selectedStudent.branch} • {selectedStudent.semester}</p>
                  </div>
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(selectedStudent.riskLevel)}`}>
                    {getRiskIcon(selectedStudent.riskLevel)}
                    <span className="capitalize">{selectedStudent.riskLevel} Risk</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{selectedStudent.attendance}%</div>
                    <div className="text-sm text-gray-600">Attendance</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{selectedStudent.cgpa}</div>
                    <div className="text-sm text-gray-600">CGPA</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{selectedStudent.riskScore}</div>
                    <div className="text-sm text-gray-600">Risk Score</div>
                  </div>
                </div>

                {selectedStudent.issues.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Identified Issues</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.issues.map((issue, index) => (
                        <span key={index} className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                          {issue}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Root Cause Analysis */}
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Root Cause Analysis</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <BookOpen className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium text-yellow-800">Academic Performance</span>
                    </div>
                    <p className="text-sm text-yellow-700">Struggling in Data Structures (45%) and Database Management (52%). Missed 3 consecutive lab sessions.</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Heart className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-800">Well-being Indicators</span>
                    </div>
                    <p className="text-sm text-blue-700">Recent wellness survey indicates high stress levels and difficulty concentrating.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Interventions</h3>
                <div className="space-y-4">
                  {selectedStudent.interventions.map((intervention, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`p-1 rounded-full ${intervention.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                        {intervention.status === 'completed' ? 
                          <CheckCircle className="h-4 w-4 text-green-600" /> : 
                          <Clock className="h-4 w-4 text-yellow-600" />
                        }
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{intervention.action}</p>
                        <p className="text-xs text-gray-500">{intervention.by} • {intervention.date}</p>
                      </div>
                    </div>
                  ))}
                  {selectedStudent.interventions.length === 0 && (
                    <p className="text-sm text-gray-500 italic">No interventions recorded yet.</p>
                  )}
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Actions</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-green-800">Schedule Counseling</p>
                    <p className="text-xs text-green-600">85% effective for similar cases</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">Parent Meeting</p>
                    <p className="text-xs text-blue-600">72% effective for attendance issues</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-sm font-medium text-purple-800">Peer Study Group</p>
                    <p className="text-xs text-purple-600">68% effective for academic support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Analytics Component
  const Analytics = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Institutional Analytics</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Risk Heatmap</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Computer Science</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{width: '25%'}}></div>
                  </div>
                  <span className="text-sm text-red-600 font-medium">High</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Electronics</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '15%'}}></div>
                  </div>
                  <span className="text-sm text-yellow-600 font-medium">Medium</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Mechanical</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '8%'}}></div>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Low</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Civil</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '5%'}}></div>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Low</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Intervention Effectiveness</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Parent Counseling</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <span className="text-sm text-green-600 font-medium">85%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Academic Support</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '78%'}}></div>
                  </div>
                  <span className="text-sm text-green-600 font-medium">78%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Financial Aid</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                  <span className="text-sm text-green-600 font-medium">92%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Peer Mentoring</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '65%'}}></div>
                  </div>
                  <span className="text-sm text-yellow-600 font-medium">65%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Trend Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">↑12%</div>
              <div className="text-sm text-gray-600">Student Retention Rate</div>
              <div className="text-xs text-gray-500 mt-1">vs last semester</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Activity className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">↓23%</div>
              <div className="text-sm text-gray-600">Early Risk Detection</div>
              <div className="text-xs text-gray-500 mt-1">faster identification</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">89%</div>
              <div className="text-sm text-gray-600">Intervention Success</div>
              <div className="text-xs text-gray-500 mt-1">average effectiveness</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Interventions Component
  const Interventions = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Intervention Management</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            <Plus className="h-4 w-4 inline mr-2" />
            New Intervention
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Interventions</h3>
            <div className="text-3xl font-bold text-blue-600 mb-2">47</div>
            <p className="text-sm text-gray-600">Currently in progress</p>
          </div>
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Completed This Week</h3>
            <div className="text-3xl font-bold text-green-600 mb-2">23</div>
            <p className="text-sm text-gray-600">Successfully resolved</p>
          </div>
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Follow-up</h3>
            <div className="text-3xl font-bold text-yellow-600 mb-2">12</div>
            <p className="text-sm text-gray-600">Require attention</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            {
              student: 'Arjun Kumar',
              type: 'Parent Counseling',
              status: 'In Progress',
              priority: 'High',
              assigned: 'Dr. Sharma',
              due: '2024-09-25',
              description: 'Discuss attendance issues and academic performance with parents'
            },
            {
              student: 'Priya Patel',
              type: 'Wellness Check',
              status: 'Scheduled',
              priority: 'Medium',
              assigned: 'Prof. Gupta',
              due: '2024-09-26',
              description: 'Follow-up on stress indicators from recent survey'
            },
            {
              student: 'Rohit Verma',
              type: 'Academic Support',
              status: 'Completed',
              priority: 'Medium',
              assigned: 'Dr. Singh',
              due: '2024-09-22',
              description: 'Extra tutoring for Data Structures course'
            }
          ].map((intervention, index) => (
            <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{intervention.student}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      intervention.priority === 'High' ? 'bg-red-100 text-red-800' :
                      intervention.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {intervention.priority} Priority
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      intervention.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      intervention.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {intervention.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{intervention.type}</p>
                  <p className="text-sm text-gray-500">{intervention.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>Assigned: {intervention.assigned}</span>
                  <span>Due: {intervention.due}</span>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">Update Status</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Student Portal Component (for student users)
  const StudentPortal = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">My Academic Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">82%</div>
            <div className="text-sm text-gray-600">Overall Attendance</div>
            <div className="text-xs text-gray-500 mt-1">Target: 75%</div>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">7.8</div>
            <div className="text-sm text-gray-600">Current CGPA</div>
            <div className="text-xs text-gray-500 mt-1">Semester 4</div>
          </div>
          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">Good</div>
            <div className="text-sm text-gray-600">Overall Status</div>
            <div className="text-xs text-gray-500 mt-1">Keep it up!</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
            <div className="space-y-4">
              {[
                { subject: 'Data Structures', score: 85, attendance: 90 },
                { subject: 'Database Management', score: 72, attendance: 85 },
                { subject: 'Computer Networks', score: 88, attendance: 78 },
                { subject: 'Operating Systems', score: 79, attendance: 82 }
              ].map((subject, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{subject.subject}</span>
                    <span className="text-sm text-gray-600">{subject.score}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">Attendance:</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${subject.attendance >= 75 ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{width: `${subject.attendance}%`}}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600">{subject.attendance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Wellness Check-in</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 mb-3">How are you feeling today?</p>
                <div className="flex space-x-2">
                  {['😊', '😐', '😟', '😰'].map((emoji, index) => (
                    <button key={index} className="text-2xl hover:scale-110 transition-transform">
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">Recommended Resources</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Study group for Database Management</li>
                  <li>• Time management workshop</li>
                  <li>• Counseling services available</li>
                </ul>
              </div>

              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Request Mentor Meeting
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render function
  const renderContent = () => {
    if (userRole === 'student') {
      return <StudentPortal />;
    }

    switch (activeView) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'students':
        return <StudentsList />;
      case 'student-detail':
        return <StudentDetail />;
      case 'analytics':
        return <Analytics />;
      case 'interventions':
        return <Interventions />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {renderContent()}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Shield className="h-6 w-6 text-blue-600" />
              <span className="text-sm text-gray-600">
                Project EduAlert - Student Academic & Wellness Intelligence System
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>SIH Problem Statement #25102</span>
              <span>•</span>
              <span>Govt. of Rajasthan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EduAlertSystem;