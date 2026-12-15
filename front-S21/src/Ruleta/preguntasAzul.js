// Banco aprobado para el aniversario de Azul (diciembre 2026).
// AP13 requiere confirmar la antigüedad del CAU; no se juega hasta completar su respuesta.
// Las cifras institucionales provienen del banco High School y de IFC 2026.
// Superficie urbana: https://sedici.unlp.edu.ar/handle/10915/189306
// Población: https://www.argentina.gob.ar/node/216966
// Teatro: https://teatroespanoldeazul.com/120-anos/
export const bancoAzul = {
  "Verdadero o falso": [
    {
      "id": "az-vf-01",
      "tipo": "verdadero-falso",
      "pregunta": "En Azul se puede estudiar Bioinformática.",
      "respuestaCorrecta": true,
      "explicacion": "La Bioinformática integra biología, informática y análisis de datos para investigar, entre otras cosas, la información genética."
    },
    {
      "id": "az-vf-02",
      "tipo": "verdadero-falso",
      "pregunta": "Para obtener un título universitario tenés que estudiar al menos cuatro años.",
      "respuestaCorrecta": false,
      "explicacion": "Las tecnicaturas universitarias ofrecen recorridos más cortos: algunas duran dos años y medio."
    },
    {
      "id": "az-vf-03",
      "tipo": "verdadero-falso",
      "pregunta": "En Azul se puede estudiar Inteligencia Artificial y Robótica.",
      "respuestaCorrecta": true,
      "explicacion": "Esta formación combina programación, automatización y sistemas inteligentes para resolver problemas reales."
    },
    {
      "id": "az-vf-04",
      "tipo": "verdadero-falso",
      "pregunta": "Para comenzar una carrera universitaria necesitás tener conocimientos previos sobre esa profesión.",
      "respuestaCorrecta": false,
      "explicacion": "Los planes de estudio incorporan contenidos progresivamente, desde los fundamentos de cada disciplina."
    },
    {
      "id": "az-vf-05",
      "tipo": "verdadero-falso",
      "pregunta": "Todas las carreras universitarias incluyen matemática.",
      "respuestaCorrecta": false,
      "explicacion": "Los contenidos dependen de cada plan de estudios; hay propuestas centradas en comunicación, derecho y otras disciplinas."
    },
    {
      "id": "az-vf-07",
      "tipo": "verdadero-falso",
      "pregunta": "Cambiarte de universidad implica perder todas las materias que ya tenés aprobadas.",
      "respuestaCorrecta": false,
      "explicacion": "Siglo 21 permite solicitar equivalencias. Se evalúan los estudios previos para determinar qué materias pueden reconocerse."
    },
    {
      "id": "az-vf-08",
      "tipo": "verdadero-falso",
      "pregunta": "En Siglo 21 podés adelantar materias durante las vacaciones de verano.",
      "respuestaCorrecta": true,
      "explicacion": "El cursado intensivo de verano permite adelantar materias habilitadas, según la oferta y las condiciones académicas."
    },
    {
      "id": "az-vf-09",
      "tipo": "verdadero-falso",
      "pregunta": "En Siglo 21 podés aprobar materias sin rendir un examen final.",
      "respuestaCorrecta": true,
      "explicacion": "La promoción permite aprobar determinadas materias sin final cuando se cumplen los requisitos de cursado y evaluación."
    },
    {
      "id": "az-vf-16",
      "tipo": "verdadero-falso",
      "pregunta": "En Siglo 21 podés rendir exámenes los sábados.",
      "respuestaCorrecta": true,
      "explicacion": "La disponibilidad de turnos depende de la modalidad, el calendario y el centro. Consultá las opciones con el equipo de Azul."
    },
    {
      "id": "az-vf-38",
      "tipo": "verdadero-falso",
      "pregunta": "En Azul se puede estudiar la Tecnicatura Universitaria en Diseño y Desarrollo de Videojuegos.",
      "respuestaCorrecta": true,
      "explicacion": "Esta carrera combina diseño de experiencias interactivas, programación y creatividad para desarrollar videojuegos."
    }
  ],
  "Multiple choice": [
    {
      "id": "az-mc-01",
      "tipo": "multiple-choice",
      "pregunta": "¿Con qué carrera podrías trabajar en petróleo, energía y exploración del suelo?",
      "opciones": [
        {
          "id": "a",
          "texto": "Gestión Ambiental"
        },
        {
          "id": "b",
          "texto": "Hidrocarburos y Geociencias"
        },
        {
          "id": "c",
          "texto": "Logística Global"
        },
        {
          "id": "d",
          "texto": "Ingeniería en Software"
        }
      ],
      "respuestaCorrecta": "b",
      "explicacion": "Hidrocarburos y Geociencias estudia los recursos energéticos, el suelo y el subsuelo, y permite participar en proyectos de exploración."
    },
    {
      "id": "az-mc-02",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera utiliza datos y tecnología para mejorar cultivos y producción agrícola?",
      "opciones": [
        {
          "id": "a",
          "texto": "Agroinformática"
        },
        {
          "id": "b",
          "texto": "Administración"
        },
        {
          "id": "c",
          "texto": "Comercio Internacional"
        },
        {
          "id": "d",
          "texto": "Gestión Ambiental"
        }
      ],
      "respuestaCorrecta": "a",
      "explicacion": "La Agroinformática aplica herramientas digitales y análisis de datos a la producción agropecuaria."
    },
    {
      "id": "az-mc-03",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera se relaciona con encuestas, estadísticas y predicción de resultados?",
      "opciones": [
        {
          "id": "a",
          "texto": "Publicidad"
        },
        {
          "id": "b",
          "texto": "Relaciones Internacionales"
        },
        {
          "id": "c",
          "texto": "Ciencia de Datos"
        },
        {
          "id": "d",
          "texto": "Gestión Turística"
        }
      ],
      "respuestaCorrecta": "c",
      "explicacion": "Ciencia de Datos utiliza estadística y herramientas informáticas para encontrar patrones y construir predicciones."
    },
    {
      "id": "az-mc-06",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué profesional se especializa en calcular riesgos para determinar cuánto debería costar un seguro de vida?",
      "opciones": [
        {
          "id": "a",
          "texto": "Contador"
        },
        {
          "id": "b",
          "texto": "Actuario"
        },
        {
          "id": "c",
          "texto": "Escribano"
        },
        {
          "id": "d",
          "texto": "Martillero"
        }
      ],
      "respuestaCorrecta": "b",
      "explicacion": "Un actuario aplica matemática, estadística y modelos financieros para evaluar riesgos y calcular primas de seguros."
    },
    {
      "id": "az-mc-07",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera podrías estudiar si quisieras dirigir un club de fútbol?",
      "opciones": [
        {
          "id": "a",
          "texto": "Gestión Turística"
        },
        {
          "id": "b",
          "texto": "Recursos Humanos"
        },
        {
          "id": "c",
          "texto": "Gestión Deportiva"
        },
        {
          "id": "d",
          "texto": "Relaciones Internacionales"
        }
      ],
      "respuestaCorrecta": "c",
      "explicacion": "Gestión Deportiva brinda herramientas de administración, planificación y dirección de organizaciones deportivas."
    },
    {
      "id": "az-mc-09",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera te permitiría especializarte en la prevención de accidentes laborales?",
      "opciones": [
        {
          "id": "a",
          "texto": "Higiene y Seguridad Laboral"
        },
        {
          "id": "b",
          "texto": "Criminología"
        },
        {
          "id": "c",
          "texto": "Gestión Ambiental"
        },
        {
          "id": "d",
          "texto": "Recursos Humanos"
        }
      ],
      "respuestaCorrecta": "a",
      "explicacion": "Higiene y Seguridad Laboral identifica riesgos y diseña medidas para prevenir accidentes y proteger la salud en el trabajo."
    },
    {
      "id": "az-mc-10",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera te permitiría gestionar la exportación de productos de una empresa de Azul?",
      "opciones": [
        {
          "id": "a",
          "texto": "Relaciones Internacionales"
        },
        {
          "id": "b",
          "texto": "Comercio Internacional"
        },
        {
          "id": "c",
          "texto": "Marketing"
        },
        {
          "id": "d",
          "texto": "Administración"
        }
      ],
      "respuestaCorrecta": "b",
      "explicacion": "Comercio Internacional aborda importaciones, exportaciones, normativa y negociación con mercados extranjeros."
    },
    {
      "id": "az-mc-13",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera podrías estudiar si quisieras especializarte en el diseño de estrategias para potenciar los destinos turísticos?",
      "opciones": [
        {
          "id": "a",
          "texto": "Gestión Turística"
        },
        {
          "id": "b",
          "texto": "Comercio Internacional"
        },
        {
          "id": "c",
          "texto": "Logística Global"
        },
        {
          "id": "d",
          "texto": "Dirección de Protocolo, Organización de Eventos y Relaciones Públicas"
        }
      ],
      "respuestaCorrecta": "a",
      "explicacion": "Gestión Turística aporta herramientas para planificar destinos, servicios y experiencias para visitantes."
    },
    {
      "id": "az-mc-14",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera se especializa en la integración de herramientas digitales en los procesos de enseñanza?",
      "opciones": [
        {
          "id": "a",
          "texto": "Gestión de Recursos Humanos"
        },
        {
          "id": "b",
          "texto": "Educación y Nuevas Tecnologías"
        },
        {
          "id": "c",
          "texto": "Psicopedagogía"
        },
        {
          "id": "d",
          "texto": "Diseño y Animación Digital"
        }
      ],
      "respuestaCorrecta": "b",
      "explicacion": "Educación y Nuevas Tecnologías integra recursos digitales y estrategias pedagógicas para enriquecer la enseñanza."
    },
    {
      "id": "az-mc-15",
      "tipo": "multiple-choice",
      "pregunta": "¿Qué carrera se especializa en la creación de conceptos creativos, eslóganes y mensajes para campañas publicitarias?",
      "opciones": [
        {
          "id": "a",
          "texto": "Comercialización (Marketing)"
        },
        {
          "id": "b",
          "texto": "Publicidad"
        },
        {
          "id": "c",
          "texto": "Marketing y Publicidad Digital"
        },
        {
          "id": "d",
          "texto": "Relaciones Públicas"
        }
      ],
      "respuestaCorrecta": "b",
      "explicacion": "Publicidad pone especial énfasis en la creatividad, los mensajes y las campañas de comunicación de marcas, aunque comparte ámbitos con el marketing."
    }
  ],
  "Aproximación": [
    {
      "id": "az-ap-01",
      "tipo": "aproximacion",
      "pregunta": "¿En qué año se fundó Azul?",
      "respuestaCorrecta": 1832,
      "unidad": "año",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Azul fue fundada el 16 de diciembre de 1832. En 2026 celebramos sus 194 años de historia."
    },
    {
      "id": "az-ap-03",
      "tipo": "aproximacion",
      "pregunta": "¿En qué año fue inaugurado el Teatro Español?",
      "respuestaCorrecta": 1897,
      "unidad": "año",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "El Teatro Español fue inaugurado el 16 de enero de 1897 y forma parte del patrimonio histórico y cultural de Azul."
    },
    {
      "id": "az-ap-04",
      "tipo": "aproximacion",
      "pregunta": "¿Entre cuántas carreras se puede elegir aproximadamente en Siglo 21?",
      "respuestaCorrecta": 115,
      "unidad": "carreras",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "El material institucional utilizado en la ruleta High School reúne unas 115 propuestas de pregrado, grado y posgrado; la oferta puede actualizarse."
    },
    {
      "id": "az-ap-05",
      "tipo": "aproximacion",
      "pregunta": "¿Cuántos estudiantes tiene aproximadamente Siglo 21 en todo el país?",
      "respuestaCorrecta": 90000,
      "unidad": "estudiantes",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Según IFC, en 2026 la comunidad de Siglo 21 supera los 90.000 estudiantes."
    },
    {
      "id": "az-ap-06",
      "tipo": "aproximacion",
      "pregunta": "¿Cuántos Centros de Aprendizaje Universitario tiene Siglo 21?",
      "respuestaCorrecta": 320,
      "unidad": "centros",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Siglo 21 informa más de 320 centros en todo el país, que acercan la universidad a distintas localidades."
    },
    {
      "id": "az-ap-07",
      "tipo": "aproximacion",
      "pregunta": "¿Cuántos profesionales se graduaron aproximadamente de Siglo 21?",
      "respuestaCorrecta": 110000,
      "unidad": "graduados",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Según IFC, en 2026 la universidad supera los 110.000 egresados."
    },
    {
      "id": "az-ap-11",
      "tipo": "aproximacion",
      "pregunta": "¿Cuántos habitantes tiene aproximadamente el partido de Azul?",
      "respuestaCorrecta": 75905,
      "unidad": "habitantes",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Según el Censo 2022, el partido de Azul registra 75.905 habitantes, incluyendo la ciudad cabecera y otras localidades."
    },
    {
      "id": "az-ap-13",
      "tipo": "aproximacion",
      "pregunta": "¿Hace cuántos años que Universidad Siglo 21 tiene presencia en Azul?",
      "respuestaCorrecta": null,
      "unidad": "años",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "El CAU Azul acompaña a quienes desean estudiar sin dejar su ciudad. La antigüedad exacta está pendiente de confirmación institucional.",
      "pendienteValidacion": true
    },
    {
      "id": "az-ap-27b",
      "tipo": "aproximacion",
      "pregunta": "¿Qué superficie tiene aproximadamente la ciudad de Azul, en kilómetros cuadrados?",
      "respuestaCorrecta": 27,
      "unidad": "km²",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Un estudio de la Universidad Nacional de La Plata estima unos 27 km² para la ciudad, no para todo el partido."
    },
    {
      "id": "az-ap-35",
      "tipo": "aproximacion",
      "pregunta": "¿Cuántos años hace que se publicó la primera parte de Don Quijote de la Mancha?",
      "respuestaCorrecta": 421,
      "unidad": "años",
      "cantidadMinimaRespuestas": 2,
      "explicacion": "Miguel de Cervantes publicó la primera parte en 1605: en 2026 se cumplen 421 años. Azul es Ciudad Cervantina desde 2007."
    }
  ],
  "Pregunta abierta": [
    {
      "id": "az-pa-01",
      "tipo": "pregunta-abierta",
      "pregunta": "Si tuvieras que recomendar un lugar de Azul a un turista, ¿cuál sería?",
      "reflexion": "Cada recomendación refleja una forma de conocer la ciudad. Compartir sus atractivos ayuda a valorar y difundir el patrimonio local."
    },
    {
      "id": "az-pa-02",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué te gustaría que tuviera Azul dentro de diez años?",
      "reflexion": "Imaginar el futuro permite identificar oportunidades de desarrollo y pensar cómo diferentes profesiones pueden contribuir a la ciudad."
    },
    {
      "id": "az-pa-03",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué trabajo elegirías si el sueldo no fuera importante?",
      "reflexion": "Pensar en lo que disfrutamos ayuda a descubrir intereses y posibles caminos profesionales."
    },
    {
      "id": "az-pa-04",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué trabajo sentís que no podrías hacer nunca?",
      "reflexion": "Reconocer nuestras preferencias y límites también ayuda a tomar decisiones sobre qué estudiar o en qué trabajar."
    },
    {
      "id": "az-pa-05",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué preferirías: tener más tiempo libre o ganar más dinero?",
      "reflexion": "Cada persona tiene prioridades diferentes. Elegir una carrera y una modalidad de estudio también implica pensar en el estilo de vida deseado."
    },
    {
      "id": "az-pa-06",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué problema del mundo te gustaría ayudar a resolver?",
      "reflexion": "Muchas profesiones surgen para responder a necesidades reales. Ese problema puede ser un punto de partida para descubrir una vocación."
    },
    {
      "id": "az-pa-07",
      "tipo": "pregunta-abierta",
      "pregunta": "Si pudieras aprender algo nuevo de un día para el otro, ¿qué elegirías?",
      "reflexion": "La curiosidad es un motor de aprendizaje. Siempre hay oportunidades para incorporar habilidades nuevas."
    },
    {
      "id": "az-pa-08",
      "tipo": "pregunta-abierta",
      "pregunta": "Si pudieras eliminar una tarea de tu vida para siempre, ¿cuál sería?",
      "reflexion": "Identificar tareas repetitivas o incómodas puede inspirar soluciones creativas, tecnológicas y nuevos emprendimientos."
    },
    {
      "id": "az-pa-15",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué tradición de Azul te gustaría que nunca se perdiera?",
      "reflexion": "Las tradiciones construyen identidad y transmiten historias entre generaciones. Preservarlas fortalece el sentido de pertenencia."
    },
    {
      "id": "az-pa-31",
      "tipo": "pregunta-abierta",
      "pregunta": "¿Qué tiene Azul que la hace diferente de otras ciudades?",
      "reflexion": "Cada ciudad tiene su identidad. Reconocer lo que distingue a Azul ayuda a valorar sus oportunidades, su cultura y su comunidad."
    }
  ],
  "Carrera misteriosa": [
    {
      "id": "az-cm-01",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Puedo determinar el valor de una propiedad.",
        "Intervengo en operaciones de compraventa y alquiler.",
        "Estoy capacitado para realizar subastas."
      ],
      "respuestasAceptadas": [
        "Martillero, Corredor Público y Corredor Inmobiliario"
      ],
      "respuestaCorrecta": "Martillero, Corredor Público y Corredor Inmobiliario",
      "explicacion": "Esta formación aborda operaciones inmobiliarias, tasaciones y subastas, conforme a los requisitos profesionales aplicables."
    },
    {
      "id": "az-cm-02",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Creo experiencias interactivas.",
        "Diseño niveles, reglas y mecánicas de juego.",
        "Combino creatividad, tecnología y programación."
      ],
      "respuestasAceptadas": [
        "Tecnicatura Universitaria en Diseño y Desarrollo de Videojuegos"
      ],
      "respuestaCorrecta": "Tecnicatura Universitaria en Diseño y Desarrollo de Videojuegos",
      "explicacion": "La carrera integra diseño y desarrollo técnico para construir experiencias de juego interactivas."
    },
    {
      "id": "az-cm-03",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Estudio las causas del delito.",
        "Analizo comportamientos y factores de riesgo.",
        "Diseño estrategias de prevención."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Criminología y Seguridad"
      ],
      "respuestaCorrecta": "Licenciatura en Criminología y Seguridad",
      "explicacion": "La criminología analiza el fenómeno delictivo y aporta herramientas para la prevención y la seguridad."
    },
    {
      "id": "az-cm-04",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Organizo celebraciones y encuentros.",
        "Trabajo con ceremonial, protocolo e imagen institucional.",
        "Podría participar en la organización de este aniversario."
      ],
      "respuestasAceptadas": [
        "Tecnicatura en Dirección de Protocolo, Organización de Eventos y Relaciones Públicas"
      ],
      "respuestaCorrecta": "Tecnicatura en Dirección de Protocolo, Organización de Eventos y Relaciones Públicas",
      "explicacion": "Esta formación combina la planificación de eventos, el ceremonial y la comunicación institucional."
    },
    {
      "id": "az-cm-05",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Trabajo con personas dentro de las empresas.",
        "Participo en entrevistas laborales.",
        "Busco mejorar el ambiente de trabajo."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Gestión de Recursos Humanos"
      ],
      "respuestaCorrecta": "Licenciatura en Gestión de Recursos Humanos",
      "explicacion": "Recursos Humanos aborda selección, capacitación, desarrollo de equipos y gestión del talento."
    },
    {
      "id": "az-cm-06",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Organizo el movimiento de productos.",
        "Trabajo con depósitos, transporte y distribución.",
        "Busco que las mercaderías lleguen a destino en tiempo y forma."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Logística Global"
      ],
      "respuestaCorrecta": "Licenciatura en Logística Global",
      "explicacion": "Logística Global planifica operaciones de transporte, almacenamiento y distribución."
    },
    {
      "id": "az-cm-07",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Analizo oportunidades de inversión.",
        "Estudio el comportamiento de los mercados.",
        "Busco generar rentabilidad administrando los riesgos."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Finanzas"
      ],
      "respuestaCorrecta": "Licenciatura en Finanzas",
      "explicacion": "Finanzas aporta herramientas para analizar inversiones, gestionar recursos y evaluar riesgos."
    },
    {
      "id": "az-cm-08",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Estudio cómo aprenden las personas.",
        "Identifico dificultades en los procesos de aprendizaje.",
        "Diseño estrategias para favorecer el desarrollo educativo."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Psicopedagogía"
      ],
      "respuestaCorrecta": "Licenciatura en Psicopedagogía",
      "explicacion": "La Psicopedagogía estudia el aprendizaje y promueve estrategias de acompañamiento e intervención."
    },
    {
      "id": "az-cm-09",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Utilizo información para detectar oportunidades comerciales.",
        "Combino tecnología y estrategia empresarial.",
        "Ayudo a las organizaciones a tomar mejores decisiones."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Inteligencia de Negocios Digitales"
      ],
      "respuestaCorrecta": "Licenciatura en Inteligencia de Negocios Digitales",
      "explicacion": "Esta carrera integra datos, tecnología y estrategia para mejorar la toma de decisiones empresariales."
    },
    {
      "id": "az-cm-10",
      "tipo": "carrera-misteriosa",
      "pregunta": "¿De qué carrera se trata?",
      "pistas": [
        "Busco soluciones a necesidades de la vida cotidiana.",
        "Diseño objetos funcionales y evalúo sus materiales.",
        "Puedo transformar una idea en un producto listo para fabricarse."
      ],
      "respuestasAceptadas": [
        "Licenciatura en Diseño Industrial"
      ],
      "respuestaCorrecta": "Licenciatura en Diseño Industrial",
      "explicacion": "Diseño Industrial combina creatividad, funcionalidad y conocimientos técnicos para desarrollar productos."
    }
  ],
  "Desafío rápido": [
    {
      "id": "az-dr-01",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Inventá un eslogan publicitario para la ciudad de Azul.",
      "explicacion": "Un buen eslogan comunica la identidad de un lugar en pocas palabras. Es una herramienta habitual de la publicidad."
    },
    {
      "id": "az-dr-02",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Definí Azul en tres palabras.",
      "explicacion": "Cada persona vive la ciudad de una manera distinta. Sus palabras reflejan recuerdos, experiencias e identidad."
    },
    {
      "id": "az-dr-03",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá una carrera que comience con la misma letra que tu nombre.",
      "explicacion": "Explorar la oferta universitaria permite descubrir carreras que quizás todavía no conocías."
    },
    {
      "id": "az-dr-05",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres excusas típicas para no estudiar.",
      "explicacion": "El tiempo, el trabajo y las responsabilidades suelen ser obstáculos reales. Una modalidad flexible puede ayudar a organizar el estudio."
    },
    {
      "id": "az-dr-07",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres profesiones que podrían trabajar dentro de una misma empresa.",
      "explicacion": "Por ejemplo, contadores, especialistas en marketing y profesionales de recursos humanos. Las organizaciones necesitan equipos diversos."
    },
    {
      "id": "az-dr-17",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres cosas que todo azuleño debería conocer.",
      "explicacion": "Por ejemplo, el Teatro Español, Casa Ronco y el Parque Municipal. Conocer la ciudad fortalece su identidad."
    },
    {
      "id": "az-dr-22",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres profesiones que podrían trabajar en la organización de esta fiesta.",
      "explicacion": "Por ejemplo, organizadores de eventos, comunicadores y especialistas en seguridad. Una celebración requiere trabajo en equipo."
    },
    {
      "id": "az-dr-34",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres habilidades que debería tener cualquier profesional.",
      "explicacion": "La comunicación, la adaptación y el trabajo en equipo son ejemplos de habilidades útiles en muchas profesiones."
    },
    {
      "id": "az-dr-39",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres lugares de Azul que visitarías con alguien que viene por primera vez.",
      "explicacion": "El patrimonio cultural, los espacios verdes y los lugares de encuentro ofrecen distintas formas de descubrir Azul."
    },
    {
      "id": "az-dr-40",
      "tipo": "desafio-rapido",
      "segundos": 10,
      "pregunta": "Nombrá tres cosas que te motivarían a empezar una carrera universitaria.",
      "explicacion": "El crecimiento personal, nuevas oportunidades y la posibilidad de cumplir un sueño son motivaciones frecuentes."
    }
  ]
};

export const preguntasAzul = Object.fromEntries(
  Object.entries(bancoAzul).map(([categoria, preguntas]) => [
    categoria, preguntas.filter((pregunta) => !pregunta.pendienteValidacion),
  ]),
);
