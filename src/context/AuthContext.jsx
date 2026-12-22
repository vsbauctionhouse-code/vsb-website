import React, { createContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
//import { baseurl } from '../service/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [fcmToken, setFcm] = useState(localStorage.getItem("fcmToken" || null));
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setUser({ token });

        }
        setLoading(false);
        //console.log(token);
    }, []);


    const getFcmToken = (newToken) => {
        setFcm(newToken)
        localStorage.setItem("fcmToken", newToken)
    }


    const loginUser = async (credentials) => {
        try {
            const res = await axiosInstance.post('/login', credentials);
            sessionStorage.setItem("Email", credentials.email);
            //console.log("login details", res);
            return res;
        } catch (error) {
            throw error;
        }
    };


    const registerUser = async (userData) => {
        const res = await axiosInstance.post('/signup', userData);
        sessionStorage.setItem("Email", userData.email);
        return res;
    };


    const verifyOtp = async (otp) => {
        // 1. Session 
        const Email = sessionStorage.getItem("Email");

        if (!Email) {
            throw new Error("Session expired. Please login again.");
        }

        // 2. Backend  verification 
        const res = await axiosInstance.post('verify-otp', {
            email: Email,
            otp: otp
        });
        //console.log("otp", res)

        if (res.status === 200) {
            const fetchToken = res.data.data.token;
            localStorage.setItem("token", fetchToken);
            setUser({ token: fetchToken });
            sessionStorage.removeItem("Email");
        }
        //console.log(user);
        return res;
    };
    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        sessionStorage.removeItem("pendingMobile");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginUser, registerUser, verifyOtp, logout, loading, getFcmToken }}>
            {children}
        </AuthContext.Provider>
    );
};