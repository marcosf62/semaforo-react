import { useState, useEffect } from "react";
const colores = ["red", "yellow", "green"];

const Semaforo = () => {

    //Estado inicial del semáforo
    const [colorActual, setColorActual] = useState("red");


    //Función para cambiar el color del semáforo
    const cambiarColor = (color) => {
        if (colorActual !== "color") {
            setColorActual(color);
        }
    };

    //EXTRA:
    //Efecto para cambiar el color del semáforo cada 2 segundos (automatico)

    useEffect(() => {
        const secuencia = ["red", "green", "yellow"];
        let indice = secuencia.indexOf(colorActual);


        const interval = setInterval(() => {

            indice = (indice + 1) % secuencia.length;
            setColorActual(secuencia[indice]);
        }, 2000);//Cada 2 segundos

        return () => clearInterval(interval);//Limpieza del intervalo al desmontar el componente
    }, [colorActual]);

    //Estilo del círculo del semáforo
    const estiloCirculo = {
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: colorActual,
        transition: "background-color 0.5s",
    };

    return (
        <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
            <h1>Semáforo</h1>
            <div style={estiloCirculo}></div>

            <div>
                {colores.map((color) => (
                    <button
                        key={color}
                        onClick={() => cambiarColor(color)}
                        disabled={color === colorActual} //Deshabilitar el botón del color actual
                        style={{
                            padding: "10px 20px",
                            margin: "5px",
                            backgroundColor: color,
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: color === colorActual ? "not-allowed" : "pointer",
                        }}                        
                    >
                        {color.toUpperCase()}
                    </button>
                ))}

            </div>

        </div>
    );
};

export default Semaforo;    