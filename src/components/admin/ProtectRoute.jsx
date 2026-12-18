
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

import { BASE_URL } from '../../utils/constants';
import { addUser } from '../../utils/userSlice';

const ProtectRoute = () => {

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {

        const fetchUser = async () => {
            try {
                const result = await axios.get(
                    BASE_URL + "/user/profile",
                    { withCredentials: true }
                );

                const userResult = result?.data?.data;

                if (userResult) {
                    dispatch(addUser(userResult));
                    setIsAuthenticated(true);
                }

            } catch (error) {
                console.log("Authentication failed:", error);
                setIsAuthenticated(false);

            } finally {
                setLoading(false);
            }
        };

        fetchUser();

    }, [dispatch]);

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    return isAuthenticated
        ? <Outlet />
        : <Navigate to="/admin/login" replace />;

};

export default ProtectRoute;
