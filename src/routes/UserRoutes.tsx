import { Navigate, Route, Routes } from "react-router-dom";
import UserLayout from "../pages/userLayout/UserLayout";
import Conversor from "../pages/userLayout/conversor/Conversor";
import Download from "../pages/userLayout/download/Download";
import Historico from "../pages/userLayout/historico/Historico";
import BaixarApps from "../pages/userLayout/baixarApps/BaixarApps"

const UserRoutes = () => {
    return (
        <Routes>
            <Route path={"/"} element={<UserLayout />}>
                <Route index element={<Navigate to={"conversor"} replace />} />
                <Route path={"conversor"} element={<Conversor />} />
                <Route path={"download"} element={<Download />} />
                <Route path={"historico"} element={<Historico />} />
                <Route path={"baixarapps"} element={<BaixarApps />}/>
            </Route>
        </Routes>
    )
}



export default UserRoutes;