import style from "./Download.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";

const Download = () => {

    return (
        <ContainerSection id={"containerDownloadGeral"} className={style.containerDownloadGeral} onClick={() => { }}

            children={<p>BZD Download</p>}
        />
    )
}

export default Download;