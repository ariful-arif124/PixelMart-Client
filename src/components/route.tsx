import {Suspense} from "react";
import {Marketplace} from "./marketplace";
import {Loading} from "./ui";
export default function MarketplaceRoute(){return <Suspense fallback={<Loading/>}><Marketplace/></Suspense>}
