/*
Program Name: MealPrep Planner
Description: A React application that allows users to add meals,
select meals for a meal plan, and generate a grocery list.
Author: Carter Robbins
Date Created: November 27, 2026
*/
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
