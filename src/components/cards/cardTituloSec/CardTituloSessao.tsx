import style from "./CardTituloSessao.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
//Tipos
type CardTituloSessaoProps = {
    tituloSessao: string;
    tituloInfo: string;
}

const CardTituloSessao = ({ tituloSessao, tituloInfo }: CardTituloSessaoProps) => {
    return (
        <ContainerDiv id={"containerCardSessao"} className={style.containerCardSessao} onClick={() => { }}
            children={
                <>
                    <h4>
                        {tituloSessao}
                    </h4>
                    <p>{tituloInfo}</p>
                </>
            }
        />
    )
}

export default CardTituloSessao;