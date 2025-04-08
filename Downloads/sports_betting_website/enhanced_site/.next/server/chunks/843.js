"use strict";
exports.id = 843;
exports.ids = [843];
exports.modules = {

/***/ 3843:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "S": () => (/* binding */ useBillFold),
/* harmony export */   "Tf": () => (/* binding */ useLeaderboard),
/* harmony export */   "lx": () => (/* binding */ useDailyPicks)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _services_api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5559);
/* harmony import */ var _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1018);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_services_api__WEBPACK_IMPORTED_MODULE_1__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_2__]);
([_services_api__WEBPACK_IMPORTED_MODULE_1__, _contexts_AuthContext__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);



// Custom hook for fetching daily picks
const useDailyPicks = ()=>{
    const { 0: picks , 1: setPicks  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{
        const fetchPicks = async ()=>{
            try {
                setLoading(true);
                const response = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].picks.getDailyPicks */ .ZP.picks.getDailyPicks();
                setPicks(response.data.picks);
            } catch (err) {
                console.error("Error fetching daily picks:", err);
                setError(err.message || "Failed to fetch daily picks");
            } finally{
                setLoading(false);
            }
        };
        fetchPicks();
    }, []);
    return {
        picks,
        loading,
        error
    };
};
// Custom hook for fetching BillFold data
const useBillFold = ()=>{
    const { isAuthenticated  } = (0,_contexts_AuthContext__WEBPACK_IMPORTED_MODULE_2__/* .useAuth */ .a)();
    const { 0: transactions , 1: setTransactions  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
    const { 0: summary , 1: setSummary  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{
        const fetchBillFoldData = async ()=>{
            if (!isAuthenticated) {
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                // Fetch transactions
                const transactionsResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].billFold.getTransactions */ .ZP.billFold.getTransactions();
                setTransactions(transactionsResponse.data.transactions);
                // Fetch summary
                const summaryResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].billFold.getSummary */ .ZP.billFold.getSummary();
                setSummary(summaryResponse.data.summary);
            } catch (err) {
                console.error("Error fetching BillFold data:", err);
                setError(err.message || "Failed to fetch BillFold data");
            } finally{
                setLoading(false);
            }
        };
        fetchBillFoldData();
    }, [
        isAuthenticated
    ]);
    // Function to create a new transaction
    const createTransaction = async (transactionData)=>{
        try {
            const response = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].billFold.createTransaction */ .ZP.billFold.createTransaction(transactionData);
            // Update transactions list
            setTransactions((prevTransactions)=>[
                    response.data.transaction,
                    ...prevTransactions
                ]);
            // Refetch summary to update balances
            const summaryResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].billFold.getSummary */ .ZP.billFold.getSummary();
            setSummary(summaryResponse.data.summary);
            return response.data.transaction;
        } catch (err) {
            console.error("Error creating transaction:", err);
            throw err;
        }
    };
    return {
        transactions,
        summary,
        loading,
        error,
        createTransaction
    };
};
// Custom hook for fetching leaderboard data
const useLeaderboard = (type = "rider")=>{
    const { isAuthenticated  } = (0,_contexts_AuthContext__WEBPACK_IMPORTED_MODULE_2__/* .useAuth */ .a)();
    const { 0: leaderboard , 1: setLeaderboard  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
    const { 0: userRank , 1: setUserRank  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
    const { 0: garyQuote , 1: setGaryQuote  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
    const { 0: loading , 1: setLoading  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
    const { 0: error , 1: setError  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{
        const fetchLeaderboard = async ()=>{
            try {
                setLoading(true);
                // Fetch leaderboard
                const response = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].leaderboard.getLeaderboard */ .ZP.leaderboard.getLeaderboard(type);
                setLeaderboard(response.data.leaderboard);
                setGaryQuote(response.data.garyQuote);
                // Set user rank if available
                if (response.data.userRank) {
                    setUserRank(response.data.userRank);
                } else if (isAuthenticated) {
                    // Fetch user's entry separately if authenticated
                    try {
                        const userResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].leaderboard.getUserEntry */ .ZP.leaderboard.getUserEntry(type);
                        setUserRank(userResponse.data);
                    } catch (userErr) {
                        console.error("Error fetching user rank:", userErr);
                    }
                }
            } catch (err) {
                console.error("Error fetching leaderboard:", err);
                setError(err.message || "Failed to fetch leaderboard");
            } finally{
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, [
        type,
        isAuthenticated
    ]);
    // Function to update points
    const updatePoints = async (points, result)=>{
        try {
            const response = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].leaderboard.updatePoints */ .ZP.leaderboard.updatePoints(type, points, result);
            // Refetch leaderboard and user rank
            const leaderboardResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].leaderboard.getLeaderboard */ .ZP.leaderboard.getLeaderboard(type);
            setLeaderboard(leaderboardResponse.data.leaderboard);
            if (isAuthenticated) {
                const userResponse = await _services_api__WEBPACK_IMPORTED_MODULE_1__/* ["default"].leaderboard.getUserEntry */ .ZP.leaderboard.getUserEntry(type);
                setUserRank(userResponse.data);
            }
            return response.data.entry;
        } catch (err) {
            console.error("Error updating points:", err);
            throw err;
        }
    };
    return {
        leaderboard,
        userRank,
        garyQuote,
        loading,
        error,
        updatePoints
    };
};

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;