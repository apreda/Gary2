"use strict";
exports.id = 18;
exports.ids = [18];
exports.modules = {

/***/ 1018:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "H": () => (/* binding */ AuthProvider),
/* harmony export */   "a": () => (/* binding */ useAuth)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5559);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_services_api__WEBPACK_IMPORTED_MODULE_2__]);
_services_api__WEBPACK_IMPORTED_MODULE_2__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];



// Create auth context
const AuthContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)();
// Auth provider component
const AuthProvider = ({ children  })=>{
    const { 0: user , 1: setUser  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true);
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    // Check if user is logged in on initial load
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const checkLoggedIn = async ()=>{
            try {
                // Check if token exists in localStorage
                const token = localStorage.getItem("token");
                if (token) {
                    // Get user profile
                    const response = await _services_api__WEBPACK_IMPORTED_MODULE_2__/* ["default"].auth.getProfile */ .ZP.auth.getProfile();
                    setUser(response.data.user);
                }
            } catch (err) {
                console.error("Authentication error:", err);
                // Clear token if invalid
                localStorage.removeItem("token");
            } finally{
                setLoading(false);
            }
        };
        checkLoggedIn();
    }, []);
    // Login function
    const login = async (email, password)=>{
        try {
            setLoading(true);
            setError(null);
            const response = await _services_api__WEBPACK_IMPORTED_MODULE_2__/* ["default"].auth.login */ .ZP.auth.login(email, password);
            // Save token to localStorage
            localStorage.setItem("token", response.token);
            // Set user in state
            setUser(response.data.user);
            return response;
        } catch (err) {
            setError(err.message || "Login failed");
            throw err;
        } finally{
            setLoading(false);
        }
    };
    // Signup function
    const signup = async (username, email, password)=>{
        try {
            setLoading(true);
            setError(null);
            const response = await _services_api__WEBPACK_IMPORTED_MODULE_2__/* ["default"].auth.signup */ .ZP.auth.signup(username, email, password);
            // Save token to localStorage
            localStorage.setItem("token", response.token);
            // Set user in state
            setUser(response.data.user);
            return response;
        } catch (err) {
            setError(err.message || "Signup failed");
            throw err;
        } finally{
            setLoading(false);
        }
    };
    // Logout function
    const logout = ()=>{
        localStorage.removeItem("token");
        setUser(null);
    };
    // Context value
    const value = {
        user,
        loading,
        error,
        login,
        signup,
        logout,
        isAuthenticated: !!user
    };
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(AuthContext.Provider, {
        value: value,
        children: children
    });
};
// Custom hook to use auth context
const useAuth = ()=>{
    const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5559:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ZP": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony exports authAPI, picksAPI, billFoldAPI, leaderboardAPI */
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9648);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([axios__WEBPACK_IMPORTED_MODULE_0__]);
axios__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

// Base URL for API calls
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
// Create axios instance with default config
const apiClient = axios__WEBPACK_IMPORTED_MODULE_0__["default"].create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});
// Add request interceptor to include auth token
apiClient.interceptors.request.use((config)=>{
    // Get token from localStorage if available
    if (false) {}
    return config;
}, (error)=>{
    return Promise.reject(error);
});
// Auth API calls
const authAPI = {
    login: async (email, password)=>{
        try {
            const response = await apiClient.post("/auth/login", {
                email,
                password
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    signup: async (username, email, password)=>{
        try {
            const response = await apiClient.post("/auth/signup", {
                username,
                email,
                password
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    getProfile: async ()=>{
        try {
            const response = await apiClient.get("/auth/me");
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};
// Picks API calls
const picksAPI = {
    getDailyPicks: async ()=>{
        try {
            const response = await apiClient.get("/picks/daily");
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    getPick: async (id)=>{
        try {
            const response = await apiClient.get(`/picks/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    recordDecision: async (pickId, decision)=>{
        try {
            const response = await apiClient.post("/picks/decision", {
                pickId,
                decision
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    generatePicks: async ()=>{
        try {
            const response = await apiClient.post("/picks/generate");
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};
// BillFold API calls
const billFoldAPI = {
    getTransactions: async ()=>{
        try {
            const response = await apiClient.get("/billFold/transactions");
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    getSummary: async ()=>{
        try {
            const response = await apiClient.get("/billFold/summary");
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    createTransaction: async (transactionData)=>{
        try {
            const response = await apiClient.post("/billFold/transactions", transactionData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};
// Leaderboard API calls
const leaderboardAPI = {
    getLeaderboard: async (type = "rider", limit = 10)=>{
        try {
            const response = await apiClient.get(`/leaderboard?type=${type}&limit=${limit}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    getUserEntry: async (type = "rider")=>{
        try {
            const response = await apiClient.get(`/leaderboard/me?type=${type}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
    updatePoints: async (type, points, result)=>{
        try {
            const response = await apiClient.post("/leaderboard/update-points", {
                type,
                points,
                result
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    auth: authAPI,
    picks: picksAPI,
    billFold: billFoldAPI,
    leaderboard: leaderboardAPI
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;