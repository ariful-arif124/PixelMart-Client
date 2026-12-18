"use client";
import {createAuthClient} from "better-auth/react";
import {jwtClient} from "better-auth/client/plugins";
export const authClient=createAuthClient({plugins:[jwtClient()]});
export async function api(path:string,options:RequestInit={},secure=false){
 const headers=new Headers(options.headers);
 if(options.body&&!(options.body instanceof FormData))headers.set("Content-Type","application/json");
 if(secure){
 const result=await authClient.token({query:{}});
 if(result.error||!result.data?.token)throw Error("Please sign in.");
 headers.set("Authorization","Bearer "+result.data.token);
 }
 const r=await fetch("/api"+path,{...options,headers,credentials:"include",cache:"no-store"});
 const data=await r.json().catch(()=>({message:"Server unavailable. Check the API connection."}));
 if(!r.ok)throw Error(data.message||"Request failed");
 return data;
}
export async function download(id:string){
 const token=await authClient.token({query:{}});
 if(!token.data?.token)throw Error("Please sign in.");
 const r=await fetch("/api/account/download/"+id,{headers:{Authorization:"Bearer "+token.data.token},credentials:"include"});
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).message||"Download failed.");
 if(r.headers.get("Content-Type")?.includes("application/json")){const d=await r.json();window.location.assign(d.url);return;}
 const blob=await r.blob(),url=URL.createObjectURL(blob),link=document.createElement("a");
 const name=r.headers.get("Content-Disposition")?.match(/filename="?([^";]+)"?/i)?.[1]||"pixelmart-download";
 link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export const productId=(p:any)=>p.id||p._id;
export const money=(n:any)=>"$"+Number(n||0).toFixed(2);
export const date=(n:any)=>n?new Date(n).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"—";
