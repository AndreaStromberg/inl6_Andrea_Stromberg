"use strict"

// Andrea Strömberg, aq0080

import { useEffect, useState } from "react"

import "./App.css"
import RabbitList from "./RabbitList"
import HomeList from "./HomeList"
import { Link, Outlet, Route, Routes } from "react-router-dom"
import RabbitDetail from "./RabbitDetail"
import HomeDetail from "./HomeDetail"
import Welcome from "./Welcome"

function App() {
  return (
    <>
      {/* Routes till de sidor som finns */}

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/rabbits" element={<RabbitList />} />
        <Route path="/rabbits/:id" element={<RabbitDetail />} />
        <Route path="/homes" element={<HomeList />} />
        <Route path="/homes/:id" element={<HomeDetail />} />
        <Route path="*" element={<p>Sidan finns inte</p>} />
      </Routes>
    </>
  )
}

export default App
