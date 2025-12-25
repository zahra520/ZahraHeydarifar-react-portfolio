import {useId, useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    return (
        <>
            <div className=" bg-gray-100 py-6">
                <h1 className=" items-center text-4xl font-bold text-blue-600">
                    Zahra Heydarifar🌿
                </h1>
                <nl>
                    <h2 className="text-2xl text-blue-800">
                        B.Sc. in Mathematics, Sharif University of Technology
                    </h2>
                </nl>
            </div>
            <div className="bg-green-100 py-6">
                <h1 className="items-start text-2xl font-bold text-blue-600">
                    Research Interests🤓
                </h1>
                <ul className="text-blue-800">
                    <li>Coding Theory</li>
                    <li>Information Theory</li>
                    <li>Neuroscience</li>
                    <li>Linear Algebra</li>
                    <li>Coding and Programming</li>
                </ul>
            </div>
            <div className="bg-blue-100 py-6">
                <h1 className="items-start text-2xl font-bold text-blue-600" >Research Experience📝</h1>
                <ul className="text-blue-800">
                    <li>Fundamentals of Neuroscience Course</li>
                    <li>Remote Collaboration with Professor Maryam Bajalan from Bulgarian
                        Academy of Sciences</li>
                    <li> Remote Collaboration with Professor Sidharth Jaggi from University of
                        Bristol.</li>
                    <li>Computational Tools for Climate Science</li>
                    <li>Rasta Web Programming Internship </li>

                </ul>
            </div>
            <div className="bg-amber-100 py-6">
                <h1 className="text-2xl font-bold text-blue-600">Computer Skills💻</h1>
                <ul className="text-blue-800">
                    <li>Java</li>
                    <li>Python</li>
                    <li>Latex</li>
                    <li>Html</li>
                    <li>JavaScript</li>
                </ul>
            </div>
            <div className="bg-purple-200 py-6">
                <h1 className="text-2xl font-bold text-blue-600">Languages🚀</h1>
                <ul className="text-blue-800">
                    <li>English: Fluent</li>
                    <li>Persian: Mother tongue</li>
                </ul>
            </div>
            <div className="bg-orange-100 py-6">
                <h1 className="text-2xl font-bold text-blue-600">Teaching Assistant👩‍🏫</h1>
                <ul className="text-blue-800">
                    <button  onClick={() => {
                        const el = document.getElementById("al");
                        el.hidden = !el.hidden;
                    }}>Algebra</button>
                    <ul id="al" hidden={true}>
                        <li>SPRING 2021</li>
                        <li>SPRING 2024</li>
                    </ul>
                    <button onClick={() => {
                        const el = document.getElementById("la");
                        el.hidden = !el.hidden;
                    }}>Linear Algebra</button>
                    <ul id="la" hidden={true}>
                        <li>FALL 2023</li>
                        <li>SPRING 2024</li>
                        <li>SPRING 2025</li>
                    </ul>
                    <button onClick={() => {
                        const el = document.getElementById("nt");
                        el.hidden = !el.hidden;
                    }}>Number Theory</button>
                    <ul id="nt" hidden={true}>
                        <li>FALL 2024</li>
                    </ul>

                </ul>
            </div>
        </>


    )
}

export default App

