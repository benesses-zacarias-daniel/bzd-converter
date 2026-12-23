import style from "./Header.module.css";
//Componetes
import Sidebar from "../sidebar/Sidebar";
import Button from "../../button/Button";
import Img from "../../img/Img";
import Logo from "../logo/Logo";
//Funções
//Ícones
import AbrirMenu from "../../../assets/icones/menuBarras.svg";
import logo from "../../../assets/logo/logoBZDConvRed.webp";
//hooks
import { useState } from "react";

const Header = () => {
    const [showMenu, setShowMenu] = useState<boolean>(false);

    const onClickControlMenu = (val: boolean) => {
        setShowMenu(val);
    }

    return (
        <>
            <header className={style.header}>
                <Logo marca={"Converter"} foco={"BZD"} scrMarca={logo} altMarca={"Logo do BZD Converter"} textoDesenvolvedor={"by Benesses Developer"} />
                <div className={style.menuCont}>
                    <Button children={
                        <Img src={AbrirMenu} alt={"Ícone de"} className={style.iconeMenu} />
                    } onClick={() => { onClickControlMenu(true) }} type={"button"} className={style.btnMenCont} />
                </div>
            </header>
            <Sidebar mostrarMenu={showMenu} footer={false} onClickOcultar={() => { onClickControlMenu(false) }} />
        </>
    )
}

export default Header;