import React from 'react';
import './App.css';
import MainBlock from './components/MainBlock';
import MainMenu from './components/MainMenu';
import { HashRouter } from 'react-router-dom';
import AboutMe from "./components/AboutMe";

function App() {
    return (
        <HashRouter>
            <div className="App">
                <MainMenu/>
                <MainBlock/>
            </div>
        </HashRouter>
    );
}

export default App;
