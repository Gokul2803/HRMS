export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/Auth/AuthenticateAdmin',
      LOGOUT: '/Auth/Logout',
    },
    USER: {
      GET_DATA: '/User/GetData',
      UPDATE_PROFILE: '/User/UpdateProfile',
    },
    SCHOOL: {
      CREATE_UPDATE_DELETE: '/User/CreateUpdateDeleteSchool',
      GET_ALL: '/User/GetSchools',
    },
    ATTENDANCE: {
      PUNCH_IN: '/Punching/AddEpunchRecord',
      PUNCH_OUT: '/Punching/UpdateEpunchRecord',
      GET_RECORDS: '/Punching/GetEpunchRecord',
      GET_ASSIGNED_SCHOOLS: '/Punching/GetAssignedSchool',
    },
    ALLOWANCE: {
      ADD_RECORD: '/DA/AddDARecord',
      GET_KM_VALUE: '/DA/GetKMValueByDateRange',
      GET_REPORT: '/DA/GetDAReportData',
    },
  },
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    ...API_CONFIG.HEADERS,
    Authorization: token ? `Bearer ${token}` : '',
  };
};
