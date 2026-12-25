import style from "./Sidebar.module.css";
//Hooks
import { useEffect, useState } from "react";
//Componentes
import { Link, useLocation } from "react-router-dom";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import Button from "../../button/Button";
import Logo from "../logo/Logo";
//Funções
import scrollPara from "../../../utils/scrollPara";
//Ícones
import fechar from "../../../assets/icones/fechar.svg";
import conversor from "../../../assets/icones/tunel.svg";
import download from "../../../assets/icones/checkSeta.svg";
import historico from "../../../assets/icones/periodo.svg";
import devices from "../../../assets/icones/devices.svg";

import conversorAzul from "../../../assets/icones/tunelA.svg";
import downloadAzul from "../../../assets/icones/checkSetaA.svg";
import historicoAzul from "../../../assets/icones/periodoA.svg";
import devicesAzul from "../../../assets/icones/devicesA.svg";

import logo from "../../../assets/logo/logoBZDConvRed.webp";
import abrir from "../../../assets/icones/abrir.svg";
import abrirPortfolio from "../../../utils/abrirLink";
//Tipos

type SidebarProps = {
    mostrarMenu: boolean;
    onClickOcultar: (val: boolean) => void;
    footer: boolean;
}

const Sidebar = ({ mostrarMenu = false, footer, onClickOcultar = () => { } }: SidebarProps) => {

    const [fade, setFade] = useState<boolean>(false);
    const { pathname } = useLocation();
    const [paginaActiva, setPaginaActiva] = useState<string>(pathname);

    const estiloContainer = `${footer ? style.containerFooter : style.containerMenu} ${fade ? style.ocultarMenu : ""}`;
    const estiloConteudo = `${footer ? style.conteudoFooter : style.contedeudoContaner}`;
    const estiloSessaoActiva = `${footer ? style.sessaoLocFooter : style.sessaoLoc}`;

    const onClickOcultarMenu = () => {
        if (!footer) {
            setTimeout(() => {
                setFade(false);
                onClickOcultar(false);
            }, 2000)

            setFade(true)
        }
    }

    useEffect(() => {
        setPaginaActiva(pathname)
        console.log(paginaActiva);
        console.log(pathname);
        console.log(paginaActiva);
    }, [pathname])

    return (

        mostrarMenu && (
            <nav>

                <ContainerSection className={estiloContainer} id={"containerMenu"} onClick={() => {
                    onClickOcultarMenu();
                }}
                    children={
                        <ContainerDiv className={estiloConteudo} id={"contedeudoContaner"} onClick={(evt) => {
                            evt.stopPropagation();
                        }}
                            children={
                                <>
                                    <ContainerDiv className={style.headerMenu} id={"headerMenu"} onClick={() => { }}
                                        children={
                                            <>
                                                <div className={style.areaLogoMenu} onClick={() => {
                                                    onClickOcultarMenu();
                                                }}>
                                                    <Logo marca={"Converter"} foco={"BZD"} scrMarca={logo} altMarca={"Logo do BZD Converter"} />
                                                    {footer && (<div className={style.sloganFooter}>
                                                        <em>
                                                            Texto pequeno de slogan
                                                        </em>
                                                    </div>)}
                                                </div>
                                                {!footer && (
                                                    <div className={style.areaBtnOcultar}>
                                                        <Button onClick={() => {
                                                            onClickOcultarMenu();
                                                        }} type={"button"} className={style.btnMenOcult}
                                                            children={
                                                                <Img src={fechar} alt={"Ícone de X"} className={style.iconeMenu} />
                                                            }
                                                        />
                                                    </div>
                                                )}
                                            </>
                                        }
                                    />
                                    <ContainerDiv className={style.containerBtnsMenu} id={"containerBtnsMenu"} onClick={() => { }}
                                        children={
                                            <>
                                                <Link to={"conversor"} className={`${style.linkMenu}`}>
                                                    <Button type={"button"} className={`${style.btnMenu} ${paginaActiva === "/conversor" ? estiloSessaoActiva : ""}`} onClick={() => {
                                                        onClickOcultarMenu();
                                                        setTimeout(() => {
                                                            scrollPara("containerConversorGeral");
                                                        }, 100)
                                                    }}
                                                        children={
                                                            <>
                                                                {!footer && (<Img src={(paginaActiva === "/conversor") ? conversorAzul : conversor} alt={conversor} />)}
                                                                <p className={style.sessaoTexto}>
                                                                    Conversor
                                                                </p>
                                                            </>
                                                        }
                                                    />
                                                </Link>
                                                <Link to={"download"} className={`${style.linkMenu}`}>
                                                    <Button type={"button"} className={`${style.btnMenu} ${(paginaActiva === "/download") ? estiloSessaoActiva : ""}`} onClick={() => {
                                                        onClickOcultarMenu();
                                                        setTimeout(() => {
                                                            scrollPara("containerDownloadGeral");
                                                        }, 100)
                                                    }}
                                                        children={
                                                            <>
                                                                {!footer && (<Img src={(paginaActiva === "/download") ? downloadAzul : download} alt={download} />)}
                                                                <p
                                                                    className={style.sessaoTexto}>
                                                                    Download
                                                                </p>
                                                                {!footer && (
                                                                    <div className={style.areaAlerta}>
                                                                        <div className={style.pontoDownload}></div>
                                                                    </div>
                                                                )}
                                                            </>
                                                        }
                                                    />
                                                </Link>
                                                <Link to={"historico"}>
                                                    <Button type={"button"} className={`${style.btnMenu} ${(paginaActiva === "/historico") ? estiloSessaoActiva : ""}`} onClick={() => {
                                                        onClickOcultarMenu();
                                                        setTimeout(() => {
                                                            scrollPara("containerHistoricoGeral")
                                                        }, 100)
                                                    }}
                                                        children={
                                                            <>
                                                                {!footer && (<Img src={(paginaActiva === "/historico") ? historicoAzul : historico} alt={historico} />)}
                                                                <p
                                                                    className={style.sessaoTexto}>
                                                                    Histórico
                                                                </p>
                                                                {!footer && (
                                                                    <div className={style.areaAlerta}>
                                                                        <div className={style.textoBrevemente}>Em breve</div>
                                                                    </div>
                                                                )}
                                                            </>
                                                        }
                                                    />
                                                </Link>
                                                <Link to={"baixarapps"}>
                                                    <Button type={"button"} className={`${style.btnMenu} ${(paginaActiva === "/baixarapps") ? estiloSessaoActiva : ""}`} onClick={() => {
                                                        onClickOcultarMenu();
                                                        setTimeout(() => {
                                                            scrollPara("containerBaixarAppsGeral")
                                                        }, 100)
                                                    }}
                                                        children={
                                                            <>
                                                                {!footer && (<Img src={(paginaActiva === "/baixarapps") ? devicesAzul : devices} alt={historico} />)}
                                                                <p className={style.sessaoTexto}>
                                                                    Baixar Apps
                                                                </p>
                                                            </>
                                                        }
                                                    />
                                                </Link>


                                            </>
                                        }
                                    />
                                    {
                                        !footer && (
                                            <ContainerDiv className={style.footerMenu} id={"footerMenu"} onClick={() => { }}
                                                children={
                                                    <>
                                                        <div className={style.areaVersao}>
                                                            <code>
                                                                v1.0.0
                                                            </code>
                                                        </div>
                                                        <div className={style.areaPortifolio}>
                                                            <a href={"https://benesses-dev.vercel.app"} onClick={() => { abrirPortfolio }} target={"_blank"} className={style.linkPortifolio}>
                                                                <p>Portifólio</p>
                                                                <Img src={abrir} alt={"Ícone de link"} />
                                                            </a>
                                                        </div>
                                                    </>
                                                }
                                            />
                                        )
                                    }
                                </>
                            }
                        />
                    }
                />
            </nav>
        )

    );
}




export default Sidebar;
