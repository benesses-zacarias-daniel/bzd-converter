import style from "./UserLayout.module.css";
import ContainerSection from "../../components/common/containerSect/ContainerSection";
import Header from "../../components/layout/header/Header";
import { Outlet } from "react-router-dom";

const UserLayout = () => {

    return (
        <>
            <Header />
            <ContainerSection id={"containerUserCont"} className={style.containerUserCont} onClick={() => { }}
                children={
                    <Outlet />
                } />
        </>
    )
}

export default UserLayout;