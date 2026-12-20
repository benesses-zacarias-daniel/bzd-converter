import style from "./Conversor.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";
import ContainerDiv from "../../../components/common/containerDiv/ContainerDiv";
import CardSelectImg from "../../../components/cards/cardSelectImg/CardSelectImg";
import CardDefinicoesImgs from "../../../components/cards/cardDefinicoesImgs/CardDefinicoesImgs";
import CardSelecionadas from "../../../components/cards/cardSelecionadas/CardSelecionadas";


const Conversor = () => {

    return (
        <ContainerSection id={"containerConversorGeral"} className={style.containerConversorGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSessao tituloSessao={"Conversor de Imagens"} tituloInfo={"Converte e otimiza as tuas imagens facilmente, sem depender de internet."} />
                    <ContainerDiv id={"containerConteudoConversor"} className={style.containerConteudoConversor} onClick={() => { }}
                        children={
                            <>

                                <CardSelectImg />
                                <CardDefinicoesImgs />
                                <CardSelecionadas />

                            </>
                        } />

                </>
            }
        />
    )
}

export default Conversor;