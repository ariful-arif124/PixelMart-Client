"use client";
import {useEffect,useState,useCallback} from "react";
import {api} from "../lib/api";
export function useData(path:string|null,secure=false,pollMs=0){
 const [data,setData]=useState<any>(null),[error,setError]=useState(""),[loading,setLoading]=useState(true),[version,setVersion]=useState(0);
 const reload=useCallback(()=>setVersion(v=>v+1),[]);
 useEffect(()=>{let active=true;if(!path){setData(null);setError("");setLoading(false);return;}setLoading(true);setError("");api(path,{},secure).then(d=>{if(active)setData(d)}).catch(e=>{if(active){setError(e.message);setData(null)}}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[path,secure,version]);
 useEffect(()=>{
  if(!path||!pollMs||loading)return;

  let active=true;
  let checking=false;

  const refresh=async()=>{
    if(checking||document.visibilityState==="hidden")return;
    checking=true;

    try{
      const result=await api(path,{},secure);

      if(active){
        setData(result);
        setError("");
      }
    }catch{}finally{
      checking=false;
    }
  };

  const timer=window.setInterval(refresh,pollMs);
  window.addEventListener("focus",refresh);
  document.addEventListener("visibilitychange",refresh);

  return()=>{
    active=false;
    window.clearInterval(timer);
    window.removeEventListener("focus",refresh);
    document.removeEventListener("visibilitychange",refresh);
  };
},[path,secure,version,pollMs,loading]);

return {data,error,loading,reload};
}
