"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="center-page"><h1>Something went wrong.</h1><p>Try again or return to the marketplace.</p><button className="btn primary" onClick={reset}>Try again</button></main>}
