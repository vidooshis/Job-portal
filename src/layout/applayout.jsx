import  Header  from "@/components/header";
import { Outlet } from "react-router-dom";
import Footer from "@/components/footer";

const AppLayout=()=>{
    return (
      <div className="overflow-x-hidden">
        <div className="grid-background "></div>
            <main className="min-h-screen container mx-auto px-4">
                <Header/>
                <Outlet />
            </main>
            <Footer/>
      </div>
    );
};

export default AppLayout;