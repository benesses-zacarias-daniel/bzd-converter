import style from "./Conversor.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";

const Conversor = () => {


    return (
        <ContainerSection id={"containerConversorGeral"} className={style.containerConversorGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSessao tituloSessao={"Conversor de Imagens"} tituloInfo={"Converte e otimiza as tuas imagens facilmente, sem depender de internet."} />

                </>
            }
        />
    )
}

export default Conversor;