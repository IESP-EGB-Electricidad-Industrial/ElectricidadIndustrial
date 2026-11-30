// ==========================================
// BASE DE DATOS DE ALUMNOS - ELECTRICIDAD INDUSTRIAL
// ==========================================
const baseDeDatos = {
    "0001": {
        nombre: "LENIN ESTALIN GUEVARA TORRES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "PONENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****533"
    },
    "0002": {
        nombre: "MARCIAL EDUARDO MATIAS SILVA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****811"
    },
    "0003": {
        nombre: "CHRISTIAM EDUARDO TAMARIZ BRONCANO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****442"
    },
    "0004": {
        nombre: "NORCA YRIS MORENO DIAZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****624"
    },
    "0005": {
        nombre: "TOMAS AQUILES LOPEZ JACHILLA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****801"
    },
    "0006": {
        nombre: "JUAN CRISOSTOMO SIFUENTES JAIMES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****244"
    },
    "0007": {
        nombre: "PAVEL MENESES PAUCAR",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****821"
    },
    "0008": {
        nombre: "DANIEL FRAAN ARIAS CAMONES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****949"
    },
    "0009": {
        nombre: "ANDRÉ RODRIGO PERÉZ BONIFACIO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****309"
    },
    "0010": {
        nombre: "JHOEL SERGIO BALLADARES OBISPO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****343"
    },
    "0011": {
        nombre: "GERO IRONS BAYLON MARIÑO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****877"
    },
    "0012": {
        nombre: "WILLIAM STEVEN CAÑARI HENOSTROZA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****360"
    },
    "0013": {
        nombre: "ANGEL DANY CARBAJAL LOPEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****696"
    },
    "0014": {
        nombre: "YULIÑO YUNIOR CARRANZA PAJUELO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****585"
    },
    "0015": {
        nombre: "RODRIGO ALEX COLLAS BLAS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****821"
    },
    "0016": {
        nombre: "MAYCOL ERICK CONSUELO MEJIA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****850"
    },
    "0017": {
        nombre: "BRIHAN JORGE DE PAZ RAMIREZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****242"
    },
    "0018": {
        nombre: "JUNIOR LENIN DEXTRE LOLI",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****834"
    },
    "0019": {
        nombre: "JEAMPIER JOSEP GAMARRA LOPEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****353"
    },
    "0020": {
        nombre: "DAIVER JHOVANI GARCIA CRUZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****537"
    },
    "0021": {
        nombre: "CARLITOS PEPE HURTADO ESPINOZA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****318"
    },
    "0022": {
        nombre: "LUIS FERNANDO JARA ARRIBASPLATA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****838"
    },
    "0023": {
        nombre: "DIEGO FERNANDO MENDOZA FLORES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****766"
    },
    "0024": {
        nombre: "JHON ALEXIS MENDOZA GASPAR",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****895"
    },
    "0025": {
        nombre: "EDSON JAMIR PASION CHAUCA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****255"
    },
    "0026": {
        nombre: "FRANKLIN REY REYES LEON",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****125"
    },
    "0027": {
        nombre: "JHONATAN FRANKLIN SAAVEDRA MORENO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****172"
    },
    "0028": {
        nombre: "ARTHUR GABRIEL SAENZ DUEÑAS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****515"
    },
    "0029": {
        nombre: "ALEXANDER ABELARDO SALAZAR FLORES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****686"
    },
    "0030": {
        nombre: "JOEL SEBASTIAN TARAZONA BLAS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****258"
    },
    "0031": {
        nombre: "YANIFF EDWIN VILLACAQUI MILLA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****716"
    },
    "0032": {
        nombre: "JHON RODRIGO CACHA RODRIGUEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****319"
    },
    "0033": {
        nombre: "JHOE YEFERSON CARO GARRO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****122"
    },
    "0034": {
        nombre: "JHOMAR JULIO DE PAZ RAMIREZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****741"
    },
    "0035": {
        nombre: "DENILSON ESTEBAN CAQUI",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****594"
    },
    "0036": {
        nombre: "YAIR RONALDO JULCA HUAMAN",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****782"
    },
    "0037": {
        nombre: "ALEXANDRO EDGAR JULCA TRINIDAD",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****035"
    },
    "0038": {
        nombre: "YASMIN ERIKA LEON AGRENDE",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****283"
    },
    "0039": {
        nombre: "YEFERSON SAUL LEON SOTELO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****671"
    },
    "0040": {
        nombre: "HENRY DAVID MACEDO ZARZOSA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****826"
    },
    "0041": {
        nombre: "JOSE JAROL MENDOZA PANDO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****140"
    },
    "0042": {
        nombre: "CLIMBER RONALDO NIETO RAMOS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****114"
    },
    "0043": {
        nombre: "PITER CARLOS NIEVES CHINCHAY",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****518"
    },
    "0044": {
        nombre: "ALVINO DEDY OSORIO REYES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****705"
    },
    "0045": {
        nombre: "YEFERSON FRAN PARDAVE MOGOLLON",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****496"
    },
    "0046": {
        nombre: "JHOJAN JAIRO RAMIREZ ROMERO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****623"
    },
    "0047": {
        nombre: "JAIRO ERICK RODRIGUEZ CHAVEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****520"
    },
    "0048": {
        nombre: "DAVID ALEMBER ROJAS HUACHO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****140"
    },
    "0049": {
        nombre: "JOSEPH ANDERSON ROJAS QUITO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****062"
    },
    "0050": {
        nombre: "FIDEL LEONARDO AURELIANO SOLIS NORABUENA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****802"
    },
    "0051": {
        nombre: "JUAN ALEX TAFUR TADEO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****795"
    },
    "0052": {
        nombre: "ESTIVEN JESUS TIBURCIO PALMA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****901"
    },
    "0053": {
        nombre: "RUSBEL FRANKLIN ALBORNOZ HIDALGO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****340"
    },
    "0054": {
        nombre: "EBER WILLY ALEJO ANGELES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****418"
    },
    "0055": {
        nombre: "NEEL FAUSTO BAUTISTA REQUEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****832"
    },
    "0056": {
        nombre: "JAIRO SPIER CAMONES LOPEZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****812"
    },
    "0057": {
        nombre: "EMERSON PEDRO CARRION MEJIA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****393"
    },
    "0058": {
        nombre: "FRANK EDER CORREA ALDAVE",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****083"
    },
    "0059": {
        nombre: "ANGELO CESAREO CRISTOBAL ZARZOSA",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****550"
    },
    "0060": {
        nombre: "RODOLFO LUIS EGUSQUIZA ARIAS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****901"
    },
    "0061": {
        nombre: "ERICK FILOMENO ESPIRITU ORTIZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****166"
    },
    "0062": {
        nombre: "JUNIOR FERNANDEZ AGURTO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****076"
    },
    "0063": {
        nombre: "DENNYS JESUS GAMARRA DE LA CRUZ",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****860"
    },
    "0064": {
        nombre: "IVAN CARLOS GARCIA SIGUEÑAS",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****750"
    },
    "0065": {
        nombre: "GERONIMO RICARDO GRANADOS ROSALES",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****346"
    },
    "0066": {
        nombre: "FRAILIN ANDRES HUANEY BARTOLO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****846"
    },
    "0067": {
        nombre: "JHUNIOR FRAYAN LOPEZ TREJO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****367"
    },
    "0068": {
        nombre: "JEDY TOMAS PAJUELO VIDAL",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****560"
    },
    "0069": {
        nombre: "NICKSON RAPREY MEDRANO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****261"
    },
    "0070": {
        nombre: "MIGUEL ISAAC RIOS RENGIFO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****506"
    },
    "0071": {
        nombre: "FREDY MANUEL SANCHEZ GUERRERO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****158"
    },
    "0072": {
        nombre: "JORDY MAYCK SANCHEZ VALDIVIANO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****065"
    },
    "0073": {
        nombre: "EDGAR TOMAS TARAZONA SOLORZANO",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****957"
    },
    "0074": {
        nombre: "HENRRY DANIEL YAURI DEXTRE",
        curso: "PLC e HMI para la Industria 4.0: Fundamentos y Aplicaciones",
        condicion: "ASISTENTE",
        horas: "96",
        fecha: "16/11 al 04/12",
        dni: "*****073"
    }
};

// ==========================================
// LÓGICA DE VERIFICACIÓN
// ==========================================
function verificarCertificado() {
    const input = document.getElementById('inputCodigo');
    let codigo = input.value.trim().toUpperCase(); 
    
    const cajaResultado = document.getElementById('resultado');
    const mensajeEstado = document.getElementById('mensajeEstado');
    const detalles = document.getElementById('detallesCertificado');
    const icono = document.getElementById('iconoEstado');

    cajaResultado.className = 'resultado';
    
    if (codigo === "") {
        alert("Por favor, ingrese un código de registro.");
        return;
    }

    // MAGIA: Si el usuario escribe "1" en vez de "0001", lo completamos automáticamente
    if (codigo.length > 0 && codigo.length < 4) {
        codigo = codigo.padStart(4, '0');
    }

    // Buscamos el código en la base de datos
    if (baseDeDatos[codigo]) {
        // CÓDIGO VÁLIDO
        const alumno = baseDeDatos[codigo];
        
        cajaResultado.classList.add('valido');
        icono.innerHTML = "✅";
        mensajeEstado.innerText = "Certificado Válido";
        mensajeEstado.style.color = "#15803d";

        // Se inyecta la información sin el campo "programa"
        detalles.innerHTML = `
            <p><strong>Código:</strong> ${codigo}</p>
            <p><strong>Nombre:</strong> ${alumno.nombre}</p>
            <p><strong>Condición:</strong> ${alumno.condicion}</p>
            <p><strong>Curso:</strong> ${alumno.curso}</p>
            <p><strong>Horas:</strong> ${alumno.horas}</p>
            <p><strong>Fecha:</strong> ${alumno.fecha}</p>
            <p><strong>DNI:</strong> ${alumno.dni}</p>
        `;
    } else {
        // CÓDIGO INVÁLIDO
        cajaResultado.classList.add('invalido');
        icono.innerHTML = "❌";
        mensajeEstado.innerText = "Certificado No Encontrado";
        mensajeEstado.style.color = "#b91c1c";
        
        detalles.innerHTML = `
            <p style="text-align:center; color: #b91c1c; border:none; margin-top: 10px;">
                El código ingresado no figura en los registros del Programa de Electricidad Industrial. Verifique e intente nuevamente.
            </p>
        `;
    }

    // Mostramos la caja
    cajaResultado.classList.remove('oculto');
}

// Permitir presionar "Enter" en el teclado
document.getElementById('inputCodigo').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        verificarCertificado();
    }
});
