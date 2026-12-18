"use client";
import Link from "next/link";
import {ArrowUpRight,Box,Search,Star,LoaderCircle,ImageOff,Heart,ShoppingBag,ArrowRight,AlertCircle,PackageOpen} from "lucide-react";
import {motion} from "motion/react";
import {money,productId} from "../lib/api";
import {useState} from "react";
import {Button} from "./shadcn/button";
export const Logo=()=> <Link href="/" className="logo"><span className="logo-mark"><Box size={22} strokeWidth={2.4}/></span>pixel<span>mart.</span></Link>;
export function Loading(){return <div className="state"><LoaderCircle className="spin" size={30}/><p>Loading PixelMart...</p></div>}
export function Empty({title="Nothing here yet",description="Check back soon.",action}:{title?:string;description?:string;action?:React.ReactNode}){return <div className="state"><PackageOpen size={32}/><h3>{title}</h3><p>{description}</p>{action}</div>}
export function ErrorState({message}:{message:string}){return <div className="error"><AlertCircle size={18}/>{message}</div>}
export function Badge({value}:{value:string}){return <span className={"badge "+String(value).toLowerCase()}>{value||"—"}</span>}
export function Picture({src,alt,className=""}:{src?:string;alt:string;className?:string}){const [badSrc,setBadSrc]=useState<string|null>(null);return src&&src!==badSrc?<img key={src} src={src} alt={alt} className={className} referrerPolicy="no-referrer" onError={()=>setBadSrc(src)}/>:<div className={"picture-placeholder "+className}><ImageOff size={25}/></div>}
export function ProductCard({p,onSave,onCompare}:{p:any;onSave?:(p:any)=>void;onCompare?:(p:any)=>void}){
 return <motion.article layout initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-5}} className="product-card">
 <Link className="product-image" href={"/products/"+productId(p)}><Picture src={p.thumbnail} alt={p.name}/><span className="file-label">{p.fileType||"Digital"}</span></Link>
 {onSave&&<button className="save-icon" aria-label={"Save "+p.name} onClick={()=>onSave(p)}><Heart size={17}/></button>}
 <div className="product-body"><div className="product-kicker"><span>{p.category}</span><span className="rating"><Star size={13} fill="currentColor"/> {p.rating?Number(p.rating).toFixed(1):"New"}</span></div><Link className="product-name" href={"/products/"+productId(p)}>{p.name}</Link><p className="creator-name">by {p.sellerName||"Creator"}</p><div className="product-bottom"><div><strong>{money(p.discountPrice??p.price)}</strong>{p.discountPrice!=null&&<del>{money(p.price)}</del>}</div><Link aria-label="View details" title="View details" className="circle-btn" href={"/products/"+productId(p)}><ArrowUpRight size={18}/></Link></div>{onCompare&&<button className="text-btn" onClick={()=>onCompare(p)}>+ Compare</button>}</div>
 </motion.article>
}
export function Section({label,title,description,link,children}:{label?:string;title:string;description?:string;link?:string;children:React.ReactNode}){return <motion.section className="section wrap" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}}><div className="section-heading"><div>{label&&<div className="eyebrow">{label}</div>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>{link&&<Button variant="outline" asChild><Link href={link}>View all <ArrowRight size={16}/></Link></Button>}</div>{children}</motion.section>}
export function SearchBox({initial="",onSearch}:{initial?:string;onSearch:(q:string)=>void}){const [value,setValue]=useState(initial);return <form className="search-box" onSubmit={e=>{e.preventDefault();onSearch(value)}}><Search size={20}/><input aria-label="Search products" value={value} onChange={e=>setValue(e.target.value)} placeholder="Search templates, UI kits, assets..."/><Button type="submit">Search</Button></form>}
