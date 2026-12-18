"use client";
import {useEffect,useState,useCallback} from "react";
import {api} from "../lib/api";
export function useData(path:string|null,secure=false){
 const [data,setData]=useState<any>(null),[error,setError]=useState(""),[loading,setLoading]=useState(true),[version,setVersion]=useState(0);
 const reload=useCallback(()=>setVersion(v=>v+1),[]);
 useEffect(()=>{let active=true;if(!path){setData(null);setError("");setLoading(false);return;}setLoading(true);setError("");api(path,{},secure).then(d=>{if(active)setData(d)}).catch(e=>{if(active){setError(e.message);setData(null)}}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[path,secure,version]);
 return {data,error,loading,reload};
}
