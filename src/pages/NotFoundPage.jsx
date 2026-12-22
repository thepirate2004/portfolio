import { Link } from "react-router-dom";
export default function NotFoundPage() { return <div className="route-page not-found"><span className="section-label">404 / PAGE NOT FOUND</span><h1>This page took<br/><span>a wrong turn.</span></h1><Link className="button button-primary" to="/">Back to home ↗</Link></div>; }
