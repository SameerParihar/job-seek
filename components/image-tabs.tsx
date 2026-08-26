"use client";
import Image from "next/image";
import {Button} from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ImageTabs(){
    const [activeTab, setActiveTab] = useState("organize");
    return(    
      <section className="border-t bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            {/* tabs */}
            <div className="flex gap-2 justify-center mb-8">
              <Button onClick={()=>setActiveTab("organize")} className={`rounded-lg  px-6 py-3 text-sm font-medium transition-colors 
                ${activeTab==="organize"
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}>Organize Applications</Button>
              <Button onClick={()=>setActiveTab("hired")} className={`rounded-lg  px-6 py-3 text-sm font-medium transition-colors 
                ${activeTab==="hired"
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}>Get Hired</Button>
              <Button onClick={()=>setActiveTab("boards")} className={`rounded-lg  px-6 py-3 text-sm font-medium transition-colors 
                ${activeTab==="boards"
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`} >Manage Boards</Button>
            </div>
          </div>
          {activeTab==="organize" && (<div className="relative mx-auto flex max-w-5xl justify-center overflow-hidden rounded-lg border border-gray-200 shadow-xl">
            <Image className="mx-auto" src="/hero-img/organize-applications.png" 
              alt="Organize Applications"
              width={600}
              height={400}/>
          </div >)}
          {activeTab==="hired" && (<div className="relative mx-auto flex max-w-5xl justify-center overflow-hidden rounded-lg border border-gray-200 shadow-xl">
            <Image className="mx-auto" src="/hero-img/get-selected.png" 
              alt="Get Hired"
              width={600}
              height={400}/>
          </div>)}
          {activeTab==="boards" && (<div className="relative mx-auto flex max-w-5xl justify-center overflow-hidden rounded-lg border border-gray-200 shadow-xl">
            <Image className="mx-auto" src="/hero-img/add-job.png" 
              alt="Manage Boards"
              width={600}
              height={400}/>
          </div>)}
        </div>
      </section>
)}