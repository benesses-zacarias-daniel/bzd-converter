const scrollPara = (id: string) => {
    const coteudo = document.getElementById(id);

    coteudo?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default scrollPara;