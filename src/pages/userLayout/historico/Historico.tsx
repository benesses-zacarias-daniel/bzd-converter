import style from "./Historico.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";

const Historico = () => {

    return (
        <ContainerSection id={"containerHistoricoGeral"} className={style.containerHistoricoGeral} onClick={() => { }}

            children={
                <>
                    <CardTituloSessao tituloSessao={"Histórico"} tituloInfo={"Área ainda ainda em desenvolvimetno"} />
                </>
            }
        />
    )
}

export default Historico;