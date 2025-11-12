import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { getEmployees } from "../api/employeeServiceApi";

export const Home: React.FC = () => {
    
const username =  useState('Admin');

const loadEmployeesData = () => {
    // Dummy function to simulate loading weather data
    return  getEmployees().then(data => {
        console.log('Employees data loaded:', data);
    }).catch(error => {
        console.error('Failed to load employees data:', error);
    });
}
    return( 
        <div>Welcome , This is the Home Sceen (after successful login )</div>  
    ); 
}

export default Home;
