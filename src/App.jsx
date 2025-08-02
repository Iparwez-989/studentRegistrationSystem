import { useState } from 'react';
import { Plus, Edit2, Trash2, Users, BookOpen, Calendar, Filter, Save, X, AlertCircle } from 'lucide-react';

const App = () => {
  const [courseTypes, setCourseTypes] = useState([
    { id: 1, name: 'Individual' },
    { id: 2, name: 'Group' },
    { id: 3, name: 'Special' }
  ]);

  const [courses, setCourses] = useState([
    { id: 1, name: 'Hindi' },
    { id: 2, name: 'English' },
    { id: 3, name: 'Urdu' },
    { id: 4, name: 'Mathematics' },
    {id : 5, name: 'Science'}
  ]);

  const [courseOfferings, setCourseOfferings] = useState([
    { id: 1, courseId: 1, courseTypeId: 1, courseName: 'Hindi', courseTypeName: 'Individual' },
    { id: 2, courseId: 2, courseTypeId: 2, courseName: 'English', courseTypeName: 'Group' },
    { id: 3, courseId: 3, courseTypeId: 1, courseName: 'Urdu', courseTypeName: 'Individual' }
  ]);

  const [registrations, setRegistrations] = useState([
    { id: 1, studentName: 'John Doe', email: 'john@email.com', phone: '123-456-7890', courseOfferingId: 1 },
    { id: 2, studentName: 'Jane Smith', email: 'jane@email.com', phone: '098-765-4321', courseOfferingId: 2 }
  ]);

  const [activeTab, setActiveTab] = useState('courseTypes');
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedCourseType, setSelectedCourseType] = useState('');
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    courseId: '',
    courseTypeId: '',
    studentName: '',
    email: '',
    phone: '',
    courseOfferingId: ''
  });

  const getNextId = (array) => Math.max(...array.map(item => item.id), 0) + 1;

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[\d\s\-\+\(\)]+$/.test(phone);

  const handleCreate = () => {
    setErrors({});
    const { name, courseId, courseTypeId, studentName, email, phone, courseOfferingId } = formData;

    let newErrors = {};

    switch (activeTab) {
      case 'courseTypes':
      case 'courses':
        if (!name.trim()) {
          newErrors.name = 'Name is required';
        }
        break;
      case 'courseOfferings':
        if (!courseId) newErrors.courseId = 'Course is required';
        if (!courseTypeId) newErrors.courseTypeId = 'Course type is required';
        break;
      case 'registrations':
        if (!studentName.trim()) newErrors.studentName = 'Student name is required';
        if (!email.trim()) newErrors.email = 'Email is required';
        else if (!validateEmail(email)) newErrors.email = 'Invalid email format';
        if (!phone.trim()) newErrors.phone = 'Phone is required';
        else if (!validatePhone(phone)) newErrors.phone = 'Invalid phone format';
        if (!courseOfferingId) newErrors.courseOfferingId = 'Course offering is required';
        break;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    switch (activeTab) {
      case 'courseTypes':
        const newCourseType = { id: getNextId(courseTypes), name: name.trim() };
        setCourseTypes([...courseTypes, newCourseType]);
        break;
      case 'courses':
        const newCourse = { id: getNextId(courses), name: name.trim() };
        setCourses([...courses, newCourse]);
        break;
      case 'courseOfferings':
        const course = courses.find(c => c.id === parseInt(courseId));
        const courseType = courseTypes.find(ct => ct.id === parseInt(courseTypeId));
        const newOffering = {
          id: getNextId(courseOfferings),
          courseId: parseInt(courseId),
          courseTypeId: parseInt(courseTypeId),
          courseName: course.name,
          courseTypeName: courseType.name
        };
        setCourseOfferings([...courseOfferings, newOffering]);
        break;
      case 'registrations':
        const newRegistration = {
          id: getNextId(registrations),
          studentName: studentName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          courseOfferingId: parseInt(courseOfferingId)
        };
        setRegistrations([...registrations, newRegistration]);
        break;
    }

    resetForm();
  };

  const handleUpdate = () => {
    setErrors({});
    const { name, courseId, courseTypeId, studentName, email, phone, courseOfferingId } = formData;

    let newErrors = {};

    switch (activeTab) {
      case 'courseTypes':
      case 'courses':
        if (!name.trim()) {
          newErrors.name = 'Name is required';
        }
        break;
      case 'courseOfferings':
        if (!courseId) newErrors.courseId = 'Course is required';
        if (!courseTypeId) newErrors.courseTypeId = 'Course type is required';
        break;
      case 'registrations':
        if (!studentName.trim()) newErrors.studentName = 'Student name is required';
        if (!email.trim()) newErrors.email = 'Email is required';
        else if (!validateEmail(email)) newErrors.email = 'Invalid email format';
        if (!phone.trim()) newErrors.phone = 'Phone is required';
        else if (!validatePhone(phone)) newErrors.phone = 'Invalid phone format';
        if (!courseOfferingId) newErrors.courseOfferingId = 'Course offering is required';
        break;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    switch (activeTab) {
      case 'courseTypes':
        setCourseTypes(courseTypes.map(ct => 
          ct.id === editingItem.id ? { ...ct, name: name.trim() } : ct
        ));
        break;
      case 'courses':
        setCourses(courses.map(c => 
          c.id === editingItem.id ? { ...c, name: name.trim() } : c
        ));
        setCourseOfferings(courseOfferings.map(co =>
          co.courseId === editingItem.id ? { ...co, courseName: name.trim() } : co
        ));
        break;
      case 'courseOfferings':
        const course = courses.find(c => c.id === parseInt(courseId));
        const courseType = courseTypes.find(ct => ct.id === parseInt(courseTypeId));
        setCourseOfferings(courseOfferings.map(co =>
          co.id === editingItem.id ? {
            ...co,
            courseId: parseInt(courseId),
            courseTypeId: parseInt(courseTypeId),
            courseName: course.name,
            courseTypeName: courseType.name
          } : co
        ));
        break;
      case 'registrations':
        setRegistrations(registrations.map(r =>
          r.id === editingItem.id ? {
            ...r,
            studentName: studentName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            courseOfferingId: parseInt(courseOfferingId)
          } : r
        ));
        break;
    }

    resetForm();
  };

  const handleDelete = (id) => {
    switch (activeTab) {
      case 'courseTypes':
        setCourseTypes(courseTypes.filter(ct => ct.id !== id));
        setCourseOfferings(courseOfferings.filter(co => co.courseTypeId !== id));
        break;
      case 'courses':
        setCourses(courses.filter(c => c.id !== id));
        setCourseOfferings(courseOfferings.filter(co => co.courseId !== id));
        break;
      case 'courseOfferings':
        setCourseOfferings(courseOfferings.filter(co => co.id !== id));
        setRegistrations(registrations.filter(r => r.courseOfferingId !== id));
        break;
      case 'registrations':
        setRegistrations(registrations.filter(r => r.id !== id));
        break;
    }
  };

  const startEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
    setErrors({});

    switch (activeTab) {
      case 'courseTypes':
      case 'courses':
        setFormData({ ...formData, name: item.name });
        break;
      case 'courseOfferings':
        setFormData({ 
          ...formData, 
          courseId: item.courseId.toString(), 
          courseTypeId: item.courseTypeId.toString() 
        });
        break;
      case 'registrations':
        setFormData({
          ...formData,
          studentName: item.studentName,
          email: item.email,
          phone: item.phone,
          courseOfferingId: item.courseOfferingId.toString()
        });
        break;
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      courseId: '',
      courseTypeId: '',
      studentName: '',
      email: '',
      phone: '',
      courseOfferingId: ''
    });
    setEditingItem(null);
    setShowForm(false);
    setErrors({});
  };

  const filteredCourseOfferings = selectedCourseType 
    ? courseOfferings.filter(co => co.courseTypeId === parseInt(selectedCourseType))
    : courseOfferings;

  const getRegistrationsForOffering = (offeringId) => {
    return registrations.filter(r => r.courseOfferingId === offeringId);
  };

  const getCourseOfferingDetails = (offeringId) => {
    return courseOfferings.find(co => co.id === offeringId);
  };

  const tabs = [
    { id: 'courseTypes', label: 'Course Types', icon: BookOpen },
    { id: 'courses', label: 'Courses', icon: Calendar },
    { id: 'courseOfferings', label: 'Course Offerings', icon: Users },
    { id: 'registrations', label: 'Student Registrations', icon: Users }
  ];

  const renderForm = () => {
    if (!showForm) return null;

    return (
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            {editingItem ? 'Edit' : 'Add New'} {activeTab.replace(/([A-Z])/g, ' $1').toLowerCase()}
          </h3>
          <button
            onClick={resetForm}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          {(activeTab === 'courseTypes' || activeTab === 'courses') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={16} className="mr-1" />
                  {errors.name}
                </p>
              )}
            </div>
          )}

          {activeTab === 'courseOfferings' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course *
                </label>
                <select
                  value={formData.courseId}
                  onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.courseId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
                </select>
                {errors.courseId && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.courseId}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Type *
                </label>
                <select
                  value={formData.courseTypeId}
                  onChange={(e) => setFormData({ ...formData, courseTypeId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.courseTypeId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Course Type</option>
                  {courseTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
                {errors.courseTypeId && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.courseTypeId}
                  </p>
                )}
              </div>
            </>
          )}

          {activeTab === 'registrations' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.studentName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter student name"
                />
                {errors.studentName && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.studentName}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter email address"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter phone number"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Offering *
                </label>
                <select
                  value={formData.courseOfferingId}
                  onChange={(e) => setFormData({ ...formData, courseOfferingId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.courseOfferingId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Course Offering</option>
                  {courseOfferings.map(offering => (
                    <option key={offering.id} value={offering.id}>
                      {offering.courseTypeName} - {offering.courseName}
                    </option>
                  ))}
                </select>
                {errors.courseOfferingId && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.courseOfferingId}
                  </p>
                )}
              </div>
            </>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              onClick={editingItem ? handleUpdate : handleCreate}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center space-x-2"
            >
              <Save size={16} />
              <span>{editingItem ? 'Update' : 'Create'}</span>
            </button>
            <button
              onClick={resetForm}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderList = () => {
    let data = [];
    let headers = [];

    switch (activeTab) {
      case 'courseTypes':
        data = courseTypes;
        headers = ['Name', 'Actions'];
        break;
      case 'courses':
        data = courses;
        headers = ['Name', 'Actions'];
        break;
      case 'courseOfferings':
        data = filteredCourseOfferings;
        headers = ['Course Type', 'Course', 'Registered Students', 'Actions'];
        break;
      case 'registrations':
        data = registrations;
        headers = ['Student Name', 'Email', 'Phone', 'Course Offering', 'Actions'];
        break;
    }

    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {headers.map((header, index) => (
                  <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  {activeTab === 'courseTypes' && (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => startEdit(item)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  )}
                  {activeTab === 'courses' && (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => startEdit(item)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  )}
                  {activeTab === 'courseOfferings' && (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.courseTypeName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.courseName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getRegistrationsForOffering(item.id).length} students
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => startEdit(item)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  )}
                  {activeTab === 'registrations' && (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.studentName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {(() => {
                          const offering = getCourseOfferingDetails(item.courseOfferingId);
                          return offering ? `${offering.courseTypeName} - ${offering.courseName}` : 'N/A';
                        })()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => startEdit(item)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {data.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No {activeTab.replace(/([A-Z])/g, ' $1').toLowerCase()} found
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Student Registration System</h1>

        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      resetForm();
                      setSelectedCourseType('');
                    }}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center space-x-2"
              >
                <Plus size={16} />
                <span>Add New</span>
              </button>

              {activeTab === 'courseOfferings' && (
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedCourseType}
                    onChange={(e) => setSelectedCourseType(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    
                    <option value=""> All Course Types</option>
                    {courseTypes.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>

                </div>
              )}
            </div>
          </div>
          {renderForm()}
          {renderList()}
        </div>
      </div>
    </div>
  );
};

export default App;