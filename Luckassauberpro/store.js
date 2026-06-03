 // Luckassauber Portal - LocalStorage Store Manager & AWS Integration Blueprint
// ============================================================================
// Currently, this application runs entirely client-side using LocalStorage.
// Below are instructions and code patterns on how to migrate to AWS services
// (API Gateway, AWS Lambda, Amazon DynamoDB, or AWS Cognito) once permissions are ready.
//
// HOW TO INTEGRATE AWS:
// 1. Define your API Base URL (e.g. AWS API Gateway Stage URL):
//    const AWS_API_BASE = "https://api.luckassauber.de/v1"; // Or API Gateway Invoke URL
//
// 2. Auth: Use AWS Cognito User Pools for user authentication and tokens, or 
//    custom API Gateway Lambda Authorizers validating JWT tokens in headers.
//
// 3. Async/Await: Network operations are asynchronous. You must modify the UI code
//    (in login.html, dashboard.html, book.html, profile.html) to 'await' these functions.
//    Example in dashboard.html:
//      Before: const bookings = getBookings(); populate(bookings);
//      After:  getBookings().then(bookings => populate(bookings)).catch(err => handleError(err));
//      Or:     const bookings = await getBookings(); populate(bookings);
// ============================================================================

const DEFAULT_USER = {
    name: "Sarah Connor",
    email: "client@luckas.com",
    password: "cleaner", // Demo password
    phone: "+49 176 12345678",
    street: "Hauptstraße 42",
    city: "10117 Berlin",
    loyaltyPoints: 4
};

const DEFAULT_BOOKINGS = [
    {
        id: "BK-9021",
        date: "2026-06-05", // Future date (Relative to May 27, 2026)
        time: "09:00",
        serviceType: "standard",
        specs: { sqm: 85, bedrooms: 2, bathrooms: 1, frequency: "biweekly" },
        addons: ["oven"],
        notes: "Key is under the doormat. Please focus on the bathroom mirror.",
        status: "pending", // pending, completed, cancelled
        price: 101.15, // Base + room counts + add-on with tax and discount
        cleanerName: "Lukas (Senior Cleaner)"
    },
    {
        id: "BK-8812",
        date: "2026-05-14",
        time: "10:00",
        serviceType: "standard",
        specs: { sqm: 85, bedrooms: 2, bathrooms: 1, frequency: "biweekly" },
        addons: [],
        notes: "Regular clean.",
        status: "completed",
        price: 83.30,
        cleanerName: "Anna (Cleaner)"
    },
    {
        id: "BK-8701",
        date: "2026-04-30",
        time: "10:00",
        serviceType: "standard",
        specs: { sqm: 85, bedrooms: 2, bathrooms: 1, frequency: "biweekly" },
        addons: ["fridge"],
        notes: "First time clean, please knock.",
        status: "completed",
        price: 107.10,
        cleanerName: "Anna (Cleaner)"
    },
    {
        id: "BK-8422",
        date: "2026-03-15",
        time: "14:00",
        serviceType: "deep",
        specs: { sqm: 85, bedrooms: 2, bathrooms: 1, frequency: "one-time" },
        addons: ["oven", "windows"],
        notes: "Need extra care with baseboards.",
        status: "completed",
        price: 196.35,
        cleanerName: "Lukas (Senior Cleaner)"
    }
];

// Initialize local database if not exists
function initDatabase() {
    if (!localStorage.getItem("luckas_user")) {
        localStorage.setItem("luckas_user", JSON.stringify(DEFAULT_USER));
    }
    if (!localStorage.getItem("luckas_bookings")) {
        localStorage.setItem("luckas_bookings", JSON.stringify(DEFAULT_BOOKINGS));
    }
}

// User Actions

/**
 * MIGRATION TO AWS (COGNITO or API GATEWAY + LAMBDA):
 * ----------------------------------------------------
 * async function loginUser(email, password) {
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/auth/login`, {
 *             method: "POST",
 *             headers: { "Content-Type": "application/json" },
 *             body: JSON.stringify({ email, password })
 *         });
 *         const data = await response.json();
 *         if (response.ok && data.token) {
 *             // Store Cognito JWT ID Token or API Token
 *             localStorage.setItem("luckas_session", JSON.stringify({
 *                 email: data.email,
 *                 name: data.name,
 *                 token: data.token
 *             }));
 *             return { success: true };
 *         }
 *         return { success: false, error: data.message };
 *     } catch (err) {
 *         console.error("AWS Auth Error:", err);
 *         return { success: false, error: "Network error" };
 *     }
 * }
 */
function loginUser(email, password) {
    const user = JSON.parse(localStorage.getItem("luckas_user"));
    if (user && user.email.toLowerCase() === email.toLowerCase() && user.password === password) {
        localStorage.setItem("luckas_session", JSON.stringify({ email: user.email, name: user.name }));
        return { success: true };
    }
    return { success: false };
}

function logoutUser() {
    localStorage.removeItem("luckas_session");
    window.location.href = "login.html";
}

function getActiveSession() {
    const session = localStorage.getItem("luckas_session");
    return session ? JSON.parse(session) : null;
}

function checkAuthRedirect() {
    const session = getActiveSession();
    const isLoginPage = window.location.pathname.endsWith("login.html") || window.location.pathname === "/" || window.location.pathname === "";
    
    if (!session && !isLoginPage) {
        window.location.href = "login.html";
    } else if (session && isLoginPage) {
        window.location.href = "dashboard.html";
    }
}

// Profile Actions

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB):
 * --------------------------------------
 * async function getUserProfile() {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return null;
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/user/profile`, {
 *             method: "GET",
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`,
 *                 "Content-Type": "application/json" 
 *             }
 *         });
 *         return await response.json(); // Returns profile details from DynamoDB
 *     } catch (err) {
 *         console.error(err);
 *         return null;
 *     }
 * }
 */
function getUserProfile() {
    return JSON.parse(localStorage.getItem("luckas_user"));
}

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB):
 * --------------------------------------
 * async function updateUserProfile(updatedProfile) {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return;
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/user/profile`, {
 *             method: "PUT",
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`,
 *                 "Content-Type": "application/json" 
 *             },
 *             body: JSON.stringify(updatedProfile)
 *         });
 *         if (response.ok) {
 *             // Update local session details if name changed
 *             if (updatedProfile.name) {
 *                 session.name = updatedProfile.name;
 *                 localStorage.setItem("luckas_session", JSON.stringify(session));
 *             }
 *         }
 *     } catch (err) {
 *         console.error("Profile update failed:", err);
 *     }
 * }
 */
function updateUserProfile(updatedProfile) {
    const user = getUserProfile();
    const merged = { ...user, ...updatedProfile };
    localStorage.setItem("luckas_user", JSON.stringify(merged));
    
    // Update session info if name changed
    const session = getActiveSession();
    if (session) {
        session.name = merged.name;
        localStorage.setItem("luckas_session", JSON.stringify(session));
    }
}

// Booking Actions

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB):
 * --------------------------------------
 * async function getBookings() {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return [];
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/bookings`, {
 *             method: "GET",
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`
 *             }
 *         });
 *         return await response.json(); // Retrieves list of client's cleanings
 *     } catch (err) {
 *         console.error(err);
 *         return [];
 *     }
 * }
 */
function getBookings() {
    return JSON.parse(localStorage.getItem("luckas_bookings")) || [];
}

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB + SES notification email):
 * -------------------------------------------------------------
 * async function saveBooking(bookingData) {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return null;
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/bookings`, {
 *             method: "POST",
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`,
 *                 "Content-Type": "application/json" 
 *             },
 *             body: JSON.stringify(bookingData)
 *         });
 *         return await response.json(); // Returns the created booking object with a database-generated ID
 *     } catch (err) {
 *         console.error("Save booking failed:", err);
 *         return null;
 *     }
 * }
 */
function saveBooking(bookingData) {
    const bookings = getBookings();
    const id = "BK-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
        id,
        status: "pending",
        cleanerName: "Lukas (Senior Cleaner)",
        ...bookingData
    };
    
    bookings.unshift(newBooking); // Add to the top
    localStorage.setItem("luckas_bookings", JSON.stringify(bookings));
    
    // Update loyalty points
    const user = getUserProfile();
    user.loyaltyPoints = (user.loyaltyPoints || 0) + 1;
    localStorage.setItem("luckas_user", JSON.stringify(user));
    
    return newBooking;
}

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB):
 * --------------------------------------
 * async function cancelBooking(bookingId) {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return false;
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/bookings/${bookingId}/cancel`, {
 *             method: "PATCH", // Or PUT
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`,
 *                 "Content-Type": "application/json" 
 *             }
 *         });
 *         return response.ok;
 *     } catch (err) {
 *         console.error("Cancel failed:", err);
 *         return false;
 *     }
 * }
 */
function cancelBooking(bookingId) {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === bookingId);
    if (index !== -1) {
        bookings[index].status = "cancelled";
        localStorage.setItem("luckas_bookings", JSON.stringify(bookings));
        return true;
    }
    return false;
}

/**
 * MIGRATION TO AWS (LAMBDA + DYNAMODB):
 * --------------------------------------
 * async function rescheduleBooking(bookingId, newDate, newTime) {
 *     const session = getActiveSession();
 *     if (!session || !session.token) return false;
 *     try {
 *         const response = await fetch(`${AWS_API_BASE}/bookings/${bookingId}/reschedule`, {
 *             method: "PATCH", // Or PUT
 *             headers: { 
 *                 "Authorization": `Bearer ${session.token}`,
 *                 "Content-Type": "application/json" 
 *             },
 *             body: JSON.stringify({ date: newDate, time: newTime })
 *         });
 *         return response.ok;
 *     } catch (err) {
 *         console.error("Reschedule failed:", err);
 *         return false;
 *     }
 * }
 */
function rescheduleBooking(bookingId, newDate, newTime) {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === bookingId);
    if (index !== -1) {
        bookings[index].date = newDate;
        bookings[index].time = newTime;
        localStorage.setItem("luckas_bookings", JSON.stringify(bookings));
        return true;
    }
    return false;
}

// Run initial seeding
initDatabase();
