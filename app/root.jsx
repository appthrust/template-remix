import { Links, Meta, Outlet, Scripts } from '@remix-run/react';
import './style.css';
export default function Root(){return <html><head><Meta/><Links/></head><body><Outlet/><Scripts/></body></html>;}
