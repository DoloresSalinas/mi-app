import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Splash.css';
import React from 'react'  

export default function Splash(){
    const navigate = useNavigate()
    useEffect(()=>{
        const t = setTimeout(()=> navigate('/home'), 1600)
        return ()=> clearTimeout(t)
    },[])
    return (
        <div className="splash-wrapper">
            <div className="splash-content">
                <div style={{display:'grid',placeItems:'center',height:'60vh'}}>
                    <div className="splash-wrapper">
                        <img src="../../public/icons/grabadora.png" alt="logo" />
                        <h1 className="splash-title">Bienvenido — Grabadora PWA</h1>
                    </div>
                </div>
            </div>

        </div>

    )
}