import style from "./Logo.module.css";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";
import scrollPara from "../../../utils/scrollPara";

interface LogoProps {
    scrMarca: string;
    altMarca: string;
    marca: string;
    foco: string;
    className?: string;
    textoDesenvolvedor?: string;
}


const Logo = ({ scrMarca, altMarca, marca, foco, className = style.corNormal, textoDesenvolvedor }: LogoProps) => {

    return (
        <ContainerDiv className={style.areaLogo}>
            <Img src={scrMarca} alt={altMarca} className={style.iconeLogo} onClick={() => {
                scrollPara("root")
            }} />
            <div className={style.areaMarca} >
                <h5 className={style.areaNome}>
                    <div className={style.area_foco}>
                        {foco}
                    </div>
                    <div className={className}>
                        {marca}
                    </div>
                </h5>
                {
                    textoDesenvolvedor && (
                        <div className={style.centroExp}>
                            {textoDesenvolvedor}
                        </div>
                    )
                }
            </div>
        </ContainerDiv >
    )
}

export default Logo;