import { Outlet } from "react-router-dom";
import Navigat from "./Navigation";
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

const Layout = () => {
    const name = JSON.parse(localStorage.getItem("name")) || "אורח"
    return (
        <>
            <img src={`http://localhost:6868/img/cropped-logo1.webp`} />

            <header>

                <Navigat />

            </header>

            <main>
                <Outlet />
                {/* <img src={`http://localhost:6868/img/Artboard-10.webp`} /> */}

            </main>
            <footer><h4 style={{ fontSize: '1rem' }}>playlist6868@gmail.com  | אתר זה פותח ע"י מירי ק. |  0583296868
            </h4>
            </footer>
        </>
    )
}
export default Layout