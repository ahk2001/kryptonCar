// Forçar o site a iniciar no topo (tela inicial) ao recarregar
    if (window.history && window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // ----------------------------------------------------
    // SISTEMA DE INTERNACIONALIZAÇÃO (ES / PT / EN)
    // Sempre inicia em Espanhol ao carregar/recarregar
    // ----------------------------------------------------
    let currentLang = 'es';
    let activeManifestoTab = 'artesanal';

    const i18nTranslations = {
      es: {
        htmlLang: 'es',
        cleanLabel: 'LIMPIAR',
        page: {
          title: 'Krypton Car — Estética Automotriz Ultra-Premium'
        },
        nav: {
          home: 'Inicio',
          manifesto: 'Manifiesto',
          services: 'Servicios',
          anatomy: 'Anatomía',
          film: 'Film',
          booking: 'Reserva',
          contact: 'Contacto',
          cta: 'Reservar Ahora'
        },
        hero: {
          title: 'Descubre el verdadero <span class="text-metallic-cobre italic font-normal">brillo</span> de tu automóvil.',
          mobileCleanBtn: 'Interactuar y Limpiar',
          resetBtn: '[ Ensuciar de Nuevo ]'
        },
        manifesto: {
          kicker: '// NUESTRA FILOSOFÍA',
          copy: 'El tiempo es implacable con las superficies. El polvo de las carreteras actúa como microabrasivo, los lavados convencionales crean marcas y la exposición diaria apaga el brillo original de la pintura. En Krypton Car no ofrecemos limpiezas rápidas. Ofrecemos preservación técnica. Cada curva, costura y milímetro de tu vehículo es tratado de forma artesanal. Corregimos imperfecciones invisibles para crear un reflejo espejo absoluto y duradero. Es la unión entre la pasión automotriz y el acabado perfecto.',
          tabArtesanal: 'Cuidado Artesanal',
          tabPremium: 'Protección Premium',
          tabTextArtesanal: 'Procesos manuales meticulosos, pulido en múltiples etapas y enfoque obsesivo en los acabados internos y externos.',
          tabTextPremium: 'Aplicación de los mejores recubrimientos cerámicos del mercado mundial, garantizando repelencia al agua, protección contra rayos UV y facilidad de mantenimiento.'
        },
        services: {
          kicker: '// NUESTROS SERVICIOS',
          title: 'Especialidades Krypton',
          items: {
            headlights: 'Restauración de Faros',
            polishing: 'Pulido Comercial',
            ozone: 'Oxigenación con Ozono',
            fullwash: 'Lavado Completo',
            engine: 'Lavado Técnico de Motor',
            interior: 'Higienización Interna'
          }
        },
        anatomy: {
          kicker: '// INSPECCIÓN INTERACTIVA',
          title: 'Anatomía del Cuidado',
          subtitle: 'Observa la precisión de cada componente. Desplaza la página para centrar el vehículo y haz clic en los puntos interactivos para revelar detalles de cada servicio.',
          hotspots: {
            capo: {
              title: 'Corrección de Pintura & Vitrificado',
              tag: '[ BRILLO ]',
              desc: 'Eliminamos micro-rayones y aplicamos una barrera cerámica de alta tecnología. El resultado es un brillo tridimensional con efecto hidrofóbico, protegiendo la pintura contra agentes químicos, rayos UV y savia de árboles.'
            },
            parabrisa: {
              title: 'Cristalización de Vidrios',
              tag: '[ VISIBILIDAD ]',
              desc: 'Un tratamiento repelente de agua avanzado para los cristales. En días de lluvia intensa, las gotas se deslizan fácilmente con el viento, garantizando total nitidez, seguridad y facilidad en la limpieza diaria.'
            },
            teto: {
              title: 'Higienización Interna Detallada',
              tag: '[ SALUD ]',
              desc: 'Mucho más que una simple aspiración. Realizamos limpieza profunda de tapizados, hidratación de cueros y eliminación de hongos y bacterias por oxi-sanitización, devolviendo el aspecto y aroma de auto nuevo.'
            },
            traseira: {
              title: 'Restauración de Plásticos & Luces',
              tag: '[ DETALLES ]',
              desc: 'Las luces traseras y los plásticos exteriores sufren con el paso del tiempo. Protegemos y restauramos el tono original de las piezas externas con selladores específicos, evitando el resecamiento y el aspecto blanquecino.'
            },
            roda: {
              title: 'Detallado de Llantas & Descontaminación',
              tag: '[ LLANTAS ]',
              desc: 'El polvillo de los frenos se acumula y daña el acabado de las llantas. Realizamos una limpieza química detallada para remover toda la contaminación ferrosa, finalizando con protección térmica que repele la suciedad.'
            }
          }
        },
        feedbacks: {
          kicker: '// TESTIMONIOS EXCLUSIVOS',
          items: [
            { quote: '"Soy extremadamente exigente con mi Porsche. Ya pasé por varios estudios, pero el cuidado artesanal que recibí aquí no tiene igual. La corrección de pintura eliminó marcas que creía permanentes. El auto parece recién salido de fábrica."' },
            { quote: '"La atención es fantástica de principio a fin. Explicaron detalladamente cada etapa del vitrificado. El efecto hidrofóbico bajo la lluvia es impresionante, la suciedad simplemente no se adhiere. Vale cada centavo por la tranquilidad."' },
            { quote: '"Impresionado con la higienización detallada. Como médico, valoro mucho la salud y la asepsia. El cuero de mi SUV fue hidratado con productos premium y volvió el aroma original de cuero nuevo sin olor a químicos baratos."' },
            { quote: '"Dejé mi clásico para una restauración completa antes de un encuentro de coleccionistas. La dedicación y el respeto por la historia del auto fueron conmovedores. El brillo tridimensional bajo el sol llamó la atención de todos."' }
          ]
        },
        booking: {
          kicker: '// COCKPIT DE RESERVA',
          title: 'Agenda tu limpieza',
          subtitle: 'Calibra los parámetros de tu atención. Después de completar toda la telemetría, presiona el botón de ignición para confirmar tu reserva.',
          systemOnline: 'SISTEMA EN LÍNEA',
          step1Title: '01. Identificación del Piloto',
          firstName: 'Nombre',
          firstNamePh: 'Tu nombre',
          lastName: 'Apellido',
          lastNamePh: 'Tu apellido',
          email: 'Correo electrónico',
          emailPh: 'tu@correo.com',
          phone: 'Teléfono',
          phonePh: '+34 600 000 000',
          step2Title: '02. Calibración del Servicio',
          selectServiceLabel: 'Selecciona el Servicio',
          selectServicePh: 'Elige un servicio...',
          selectProLabel: 'Selecciona el Profesional',
          selectProFirstPh: 'Selecciona primero el servicio...',
          selectProPh: 'Elige el profesional...',
          services: {
            vitrificacao: 'Vitreous Protection (Vitrificado)',
            correcao: 'Paint Correction (Pulido Técnico)',
            detalhamento: 'Interior Detailing (Detallado Interno)'
          },
          step3Title: '03. Agenda & Cronometraje',
          availableHours: 'Horarios Disponibles',
          selectProDateHint: 'Selecciona el profesional y la fecha...',
          hourReserved: 'Ocupado',
          hourAvailable: 'Disponible',
          telemetryKicker: '// ESTADO DE TELEMETRÍA',
          checkPilot: '01. Registro Piloto',
          checkCalib: '02. Calibración del Servicio',
          checkAgenda: '03. Fecha & Horario',
          statusPending: 'PENDIENTE',
          statusPartial: 'PARCIAL',
          statusStable: 'ESTABLE',
          statusCalibrated: 'CALIBRADO',
          statusScheduled: 'AGENDADO',
          gaugeCalib: 'CALIBRACIÓN',
          gaugeTuning: 'SINTONIZANDO',
          gaugeReady: 'LISTO',
          pressToBook: 'Presiona Para Reservar',
          myBookingsBtn: 'Mis Reservas'
        },
        calendar: {
          months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
          days: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
          dateFormat: (d, m, y) => `${d} de ${m} de ${y}`,
          atTime: 'a las'
        },
        voucher: {
          badge: 'Reserva Confirmada',
          title: 'Iniciando tu Experiencia',
          subtitle: 'Tu reserva ha sido registrada con éxito en nuestro atelier de preservación.',
          owner: 'Propietario',
          service: 'Servicio Seleccionado',
          pro: 'Técnico Encargado',
          datetime: 'Cronometraje',
          newBtn: 'Nueva Reserva',
          closeBtn: 'Cerrar'
        },
        modalBookings: {
          title: 'Informe de Diagnóstico de Reservas',
          colService: 'Servicio',
          colPro: 'Técnico',
          colDatetime: 'Cronometraje',
          colAction: 'Acción',
          cancelBtn: 'Cancelar',
          empty: 'No se encontraron reservas activas en este dispositivo.',
          synced: 'Sincronizado con Slotty Engine',
          clearBtn: 'Borrar Registros',
          confirmClear: '¿Deseas eliminar todos los registros de reserva en este navegador?'
        },
        contact: {
          kicker: '// RESERVA EXCLUSIVA',
          title: '¿Tienes alguna duda? Contáctanos.',
          subtitle: 'Descubre el verdadero potencial estético de tu automóvil. Agenda tu atención particular con nuestros especialistas técnicos.',
          cta: 'Iniciar Atención'
        },
        footer: {
          studioTag: 'Estudio de Preservación',
          about: 'Mucho más que estética, elevamos la conservación de automóviles de lujo al estado de arte técnico. Procesos artesanales y telemetría precisa para cada milímetro de tu vehículo.',
          navTitle: 'Navegación',
          hoursTitle: 'Horarios',
          monFri: 'Lunes a Viernes',
          monFriHours: '08:00h a 19:00h',
          sat: 'Sábados',
          satHours: '08:00h a 13:00h',
          sun: 'Domingos',
          sunHours: 'Cerrado (Cita Privada)',
          atelierTitle: 'Atelier Privado',
          cityCountry: 'Florianópolis, SC — Brasil',
          directChannel: 'Canal Directo',
          rights: '© 2026 KRYPTON CAR. Todos los derechos reservados.',
          privacy: 'Términos de Privacidad',
          tech: 'Preservación Técnica'
        },
        mobileClean: {
          mode: 'Modo de Interacción',
          instruction: 'Desliza el dedo para limpiar el vehículo',
          hint: 'Toca y desliza sobre el auto'
        }
      },
      pt: {
        htmlLang: 'pt-BR',
        cleanLabel: 'LIMPAR',
        page: {
          title: 'Krypton Car — Estética Automotiva Ultra-Premium'
        },
        nav: {
          home: 'Início',
          manifesto: 'Manifesto',
          services: 'Serviços',
          anatomy: 'Anatomia',
          film: 'Filme',
          booking: 'Agendamento',
          contact: 'Contato',
          cta: 'Reservar Agora'
        },
        hero: {
          title: 'Descubra o verdadeiro <span class="text-metallic-cobre italic font-normal">brilho</span> do seu automóvel.',
          mobileCleanBtn: 'Interagir e Limpar',
          resetBtn: '[ Sujar Novamente ]'
        },
        manifesto: {
          kicker: '// NOSSA FILOSOFIA',
          copy: 'O tempo é implacável com as superfícies. A poeira das estradas atua como micro-abrasivo, as lavagens convencionais criam marcas e a exposição diária apaga o brilho original da pintura. Na Krypton Car, nós não oferecemos limpezas rápidas. Oferecemos preservação técnica. Cada curva, costura e milímetro do seu veículo é tratado de forma artesanal. Corrigimos imperfeições invisíveis para criar um reflexo espelhado absoluto e duradouro. É a união entre a paixão automotiva e o acabamento perfeito.',
          tabArtesanal: 'Cuidado Artesanal',
          tabPremium: 'Proteção Premium',
          tabTextArtesanal: 'Processos manuais meticulosos, polimento em múltiplas etapas e foco obsessivo nos acabamentos internos e externos.',
          tabTextPremium: 'Aplicação dos melhores revestimentos cerâmicos do mercado mundial, garantindo repelência à água, proteção contra raios UV e facilidade de manutenção.'
        },
        services: {
          kicker: '// NOSSOS SERVIÇOS',
          title: 'Especialidades Krypton',
          items: {
            headlights: 'Revitalização de Faróis',
            polishing: 'Polimento Comercial',
            ozone: 'Oxigenação com Ozônio',
            fullwash: 'Lavagem Completa',
            engine: 'Lavagem Técnica de Motor',
            interior: 'Higienização Interna'
          }
        },
        anatomy: {
          kicker: '// INSPEÇÃO INTERATIVA',
          title: 'Anatomia do Cuidado',
          subtitle: 'Observe a precisão de cada componente. Role a página para fazer o carro se posicionar no centro e clique nos hotspots interativos para revelar detalhes de cada serviço.',
          hotspots: {
            capo: {
              title: 'Correção de Pintura & Vitrificação',
              tag: '[ BRILHO ]',
              desc: 'Eliminamos micro-riscos e aplicamos uma barreira cerâmica de alta tecnologia. O resultado é um brilho tridimensional com efeito hidrofóbico, protegendo a pintura contra agentes químicos, raios UV e seiva de árvores.'
            },
            parabrisa: {
              title: 'Cristalização de Vidros',
              tag: '[ VISIBILIDADE ]',
              desc: 'Um tratamento repelente de água avançado para os vidros. Em dias de chuva pesada, as gotas deslizam facilmente com o vento, garantindo total nitidez, segurança e facilidade na limpeza de sujeiras do dia a dia.'
            },
            teto: {
              title: 'Higienização Interna Detalhada',
              tag: '[ SAÚDE ]',
              desc: 'Muito além de uma simples aspiração. Realizamos a higienização profunda de estofados, hidratação de couros e eliminação de fungos e bactérias por oxi-sanitização, devolvendo aquele aspecto e cheiro de carro novo.'
            },
            traseira: {
              title: 'Revitalização de Plásticos & Lanternas',
              tag: '[ DETALHES ]',
              desc: 'As lanternas traseiras e os plásticos externos sofrem com a ação do tempo. Protegemos e restauramos o tom original das peças externas com selantes específicos, evitando o ressecamento e o visual esbranquiçado.'
            },
            roda: {
              title: 'Detalhamento de Rodas & Remoção Ferrosa',
              tag: '[ RODAS ]',
              desc: 'A fuligem dos freios acumula e danifica o acabamento das rodas. Fazemos uma limpeza química detalhada para remover toda a contaminação ferrosa, finalizando com proteção térmica que repele a sujeira por muito mais tempo.'
            }
          }
        },
        feedbacks: {
          kicker: '// DEPOIMENTOS EXCLUSIVOS',
          items: [
            { quote: '"Eu sou extremamente exigente com meu Porsche. Já passei por vários estúdios, mas o cuidado artesanal que recebi aqui foi sem igual. A correção de pintura removeu marcas que eu achava permanentes. O carro parece ter saído da fábrica hoje."' },
            { quote: '"O atendimento deles é fantástico do início ao fim. Eles explicaram detalhadamente cada etapa da vitrificação. O efeito hidrofóbico na chuva é impressionante, a sujeira simplesmente não gruda. Vale cada centavo pela paz de espírito."' },
            { quote: '"Impressionado com a higienização detalhada. Como médico, prezo muito pela saúde e assepsia. O couro do meu utilitário foi hidratado com produtos premium, e o cheiro original de couro novo retornou sem aquele odor forte de químicos baratos."' },
            { quote: '"Deixei meu clássico para uma revitalização completa antes de um encontro de colecionadores. A dedicação e o respeito deles com a história do carro foram comoventes. O brilho tridimensional sob o sol chamou a atenção de todos."' }
          ]
        },
        booking: {
          kicker: '// COCKPIT DE AGENDAMENTO',
          title: 'Agende sua limpeza',
          subtitle: 'Calibre os parâmetros do seu atendimento. Após preencher toda a telemetria, acione o botão de ignição para confirmar sua reserva.',
          systemOnline: 'SYSTEM ONLINE',
          step1Title: '01. Identificação do Piloto',
          firstName: 'Nome',
          firstNamePh: 'Seu nome',
          lastName: 'Sobrenome',
          lastNamePh: 'Seu sobrenome',
          email: 'E-mail',
          emailPh: 'seu@email.com',
          phone: 'Telefone',
          phonePh: '(11) 99999-0000',
          step2Title: '02. Calibração do Serviço',
          selectServiceLabel: 'Selecione o Serviço',
          selectServicePh: 'Escolha um serviço...',
          selectProLabel: 'Selecione o Profissional',
          selectProFirstPh: 'Selecione primeiro o serviço...',
          selectProPh: 'Escolha o profissional...',
          services: {
            vitrificacao: 'Vitreous Protection (Vitrificação)',
            correcao: 'Paint Correction (Polimento Técnico)',
            detalhamento: 'Interior Detailing (Detalhamento Interno)'
          },
          step3Title: '03. Agenda & Cronometragem',
          availableHours: 'Horários Disponíveis',
          selectProDateHint: 'Selecione o profissional e a data...',
          hourReserved: 'Ocupado',
          hourAvailable: 'Disponível',
          telemetryKicker: '// STATUS DA TELEMETRIA',
          checkPilot: '01. Registro Piloto',
          checkCalib: '02. Calibração do Serviço',
          checkAgenda: '03. Data & Horário',
          statusPending: 'PENDENTE',
          statusPartial: 'PARCIAL',
          statusStable: 'ESTÁVEL',
          statusCalibrated: 'CALIBRADO',
          statusScheduled: 'AGENDADO',
          gaugeCalib: 'CALIBRAÇÃO',
          gaugeTuning: 'SINTONIZANDO',
          gaugeReady: 'READY',
          pressToBook: 'Pressione Para Reservar',
          myBookingsBtn: 'Meus Agendamentos'
        },
        calendar: {
          months: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
          days: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
          dateFormat: (d, m, y) => `${d} de ${m} de ${y}`,
          atTime: 'às'
        },
        voucher: {
          badge: 'Reserva Confirmada',
          title: 'Iniciando sua Experiência',
          subtitle: 'Seu agendamento foi registrado com sucesso em nosso ateliê de preservação.',
          owner: 'Proprietário',
          service: 'Serviço Selecionado',
          pro: 'Técnico Encarregado',
          datetime: 'Cronometragem',
          newBtn: 'Nova Reserva',
          closeBtn: 'Fechar'
        },
        modalBookings: {
          title: 'Relatório de Diagnóstico de Reservas',
          colService: 'Serviço',
          colPro: 'Técnico',
          colDatetime: 'Cronometragem',
          colAction: 'Ação',
          cancelBtn: 'Cancelar',
          empty: 'Nenhum agendamento ativo encontrado nesta máquina.',
          synced: 'Sincronizado com Slotty Engine',
          clearBtn: 'Apagar Registros',
          confirmClear: 'Deseja apagar todos os registros de agendamento neste navegador?'
        },
        contact: {
          kicker: '// AGENDAMENTO EXCLUSIVO',
          title: 'Ficou alguma dúvida? Entre em contato.',
          subtitle: 'Descubra o verdadeiro potencial estético do seu automóvel. Agende seu atendimento particular com nossos especialistas técnicos.',
          cta: 'Iniciar Atendimento'
        },
        footer: {
          studioTag: 'Estúdio de Preservação',
          about: 'Muito além de estética, elevamos a conservação de automóveis de luxo ao estado de arte técnica. Processos artesanais e telemetria precisa para cada milímetro do seu veículo.',
          navTitle: 'Navegação',
          hoursTitle: 'Horários',
          monFri: 'Segunda a Sexta',
          monFriHours: '08:00h às 19:00h',
          sat: 'Sábados',
          satHours: '08:00h às 13:00h',
          sun: 'Domingos',
          sunHours: 'Fechado (Particular)',
          atelierTitle: 'Ateliê Particular',
          cityCountry: 'Florianópolis, SC — Brasil',
          directChannel: 'Canal Direto',
          rights: '© 2026 KRYPTON CAR. Todos os direitos reservados.',
          privacy: 'Termos de Privacidade',
          tech: 'Preservação Técnica'
        },
        mobileClean: {
          mode: 'Modo de Interação',
          instruction: 'Deslize o dedo para limpar o veículo',
          hint: 'Toque e deslize sobre o carro'
        }
      },
      en: {
        htmlLang: 'en',
        cleanLabel: 'CLEAN',
        page: {
          title: 'Krypton Car — Ultra-Premium Automotive Aesthetics'
        },
        nav: {
          home: 'Home',
          manifesto: 'Manifesto',
          services: 'Services',
          anatomy: 'Anatomy',
          film: 'Film',
          booking: 'Booking',
          contact: 'Contact',
          cta: 'Book Now'
        },
        hero: {
          title: 'Discover the true <span class="text-metallic-cobre italic font-normal">shine</span> of your automobile.',
          mobileCleanBtn: 'Interact & Clean',
          resetBtn: '[ Dirty Again ]'
        },
        manifesto: {
          kicker: '// OUR PHILOSOPHY',
          copy: 'Time is relentless on surfaces. Road dust acts as a micro-abrasive, conventional washes leave swirl marks, and daily exposure dulls the original paint gloss. At Krypton Car, we do not offer quick washes. We offer technical preservation. Every curve, stitch, and millimeter of your vehicle is treated with artisanal precision. We correct invisible imperfections to create an absolute, lasting mirror reflection. It is the union between automotive passion and flawless finish.',
          tabArtesanal: 'Artisanal Care',
          tabPremium: 'Premium Protection',
          tabTextArtesanal: 'Meticulous manual processes, multi-stage polishing, and obsessive attention to interior and exterior finishes.',
          tabTextPremium: 'Application of the finest ceramic coatings on the global market, ensuring water repellency, UV protection, and effortless maintenance.'
        },
        services: {
          kicker: '// OUR SERVICES',
          title: 'Krypton Specialties',
          items: {
            headlights: 'Headlight Restoration',
            polishing: 'Commercial Polishing',
            ozone: 'Ozone Sanitization',
            fullwash: 'Full Detail Wash',
            engine: 'Technical Engine Bay Wash',
            interior: 'Interior Sanitization'
          }
        },
        anatomy: {
          kicker: '// INTERACTIVE INSPECTION',
          title: 'Anatomy of Care',
          subtitle: 'Observe the precision of every component. Scroll down to center the vehicle and click the interactive hotspots to reveal details about each service.',
          hotspots: {
            capo: {
              title: 'Paint Correction & Ceramic Coating',
              tag: '[ GLOSS ]',
              desc: 'We eliminate micro-scratches and apply a high-tech ceramic barrier. The result is a three-dimensional gloss with hydrophobic effect, protecting paintwork against chemicals, UV rays, and tree sap.'
            },
            parabrisa: {
              title: 'Glass Crystallization',
              tag: '[ VISIBILITY ]',
              desc: 'An advanced water-repellent treatment for automotive glass. In heavy rain, droplets glide off effortlessly with the wind, ensuring total clarity, safety, and easy daily cleaning.'
            },
            teto: {
              title: 'Detailed Interior Sanitization',
              tag: '[ HEALTH ]',
              desc: 'Far beyond simple vacuuming. We perform deep upholstery cleaning, leather conditioning, and elimination of fungi and bacteria via ozone sanitization, restoring that brand-new car feel and scent.'
            },
            traseira: {
              title: 'Trim & Taillight Restoration',
              tag: '[ DETAILS ]',
              desc: 'Taillights and exterior trim suffer from weathering over time. We protect and restore the original tone of exterior components with dedicated sealants, preventing dryness and fading.'
            },
            roda: {
              title: 'Wheel Detailing & Iron Removal',
              tag: '[ WHEELS ]',
              desc: 'Brake dust builds up and damages wheel finishes. We perform a detailed chemical decontamination to remove all ferrous particles, finishing with heat-resistant protection that repels grime.'
            }
          }
        },
        feedbacks: {
          kicker: '// EXCLUSIVE TESTIMONIALS',
          items: [
            { quote: '"I am extremely demanding with my Porsche. I have visited several studios, but the artisanal care I received here was unmatched. The paint correction removed marks I thought were permanent. The car looks brand new."' },
            { quote: '"Their service is fantastic from start to finish. They explained every step of the ceramic coating in detail. The hydrophobic effect in the rain is impressive—dirt simply does not stick. Worth every penny for peace of mind."' },
            { quote: '"Impressed with the detailed sanitization. As a physician, I deeply value health and hygiene. My SUV leather was conditioned with premium products, and the original new-leather scent returned without harsh chemical odors."' },
            { quote: '"I left my classic for a full restoration before a collectors meet. Their dedication and respect for the car’s history were moving. The three-dimensional gloss under the sun caught everyone’s attention."' }
          ]
        },
        booking: {
          kicker: '// BOOKING COCKPIT',
          title: 'Schedule your detail',
          subtitle: 'Calibrate your service parameters. After completing all telemetry fields, press the ignition button to confirm your booking.',
          systemOnline: 'SYSTEM ONLINE',
          step1Title: '01. Pilot Identification',
          firstName: 'First Name',
          firstNamePh: 'Your first name',
          lastName: 'Last Name',
          lastNamePh: 'Your last name',
          email: 'E-mail',
          emailPh: 'you@email.com',
          phone: 'Phone',
          phonePh: '+1 (555) 000-0000',
          step2Title: '02. Service Calibration',
          selectServiceLabel: 'Select Service',
          selectServicePh: 'Choose a service...',
          selectProLabel: 'Select Specialist',
          selectProFirstPh: 'Select a service first...',
          selectProPh: 'Choose a specialist...',
          services: {
            vitrificacao: 'Vitreous Protection (Ceramic Coating)',
            correcao: 'Paint Correction (Technical Polishing)',
            detalhamento: 'Interior Detailing'
          },
          step3Title: '03. Schedule & Timing',
          availableHours: 'Available Slots',
          selectProDateHint: 'Select specialist and date...',
          hourReserved: 'Booked',
          hourAvailable: 'Available',
          telemetryKicker: '// TELEMETRY STATUS',
          checkPilot: '01. Pilot Registry',
          checkCalib: '02. Service Calibration',
          checkAgenda: '03. Date & Time',
          statusPending: 'PENDING',
          statusPartial: 'PARTIAL',
          statusStable: 'STABLE',
          statusCalibrated: 'CALIBRATED',
          statusScheduled: 'SCHEDULED',
          gaugeCalib: 'CALIBRATION',
          gaugeTuning: 'TUNING',
          gaugeReady: 'READY',
          pressToBook: 'Press To Book',
          myBookingsBtn: 'My Bookings'
        },
        calendar: {
          months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
          days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          dateFormat: (d, m, y) => `${m} ${d}, ${y}`,
          atTime: 'at'
        },
        voucher: {
          badge: 'Booking Confirmed',
          title: 'Igniting Your Experience',
          subtitle: 'Your appointment has been successfully registered at our preservation studio.',
          owner: 'Owner',
          service: 'Selected Service',
          pro: 'Assigned Technician',
          datetime: 'Date & Time',
          newBtn: 'New Booking',
          closeBtn: 'Close'
        },
        modalBookings: {
          title: 'Booking Diagnostics Report',
          colService: 'Service',
          colPro: 'Technician',
          colDatetime: 'Date & Time',
          colAction: 'Action',
          cancelBtn: 'Cancel',
          empty: 'No active bookings found on this device.',
          synced: 'Synced with Slotty Engine',
          clearBtn: 'Clear Records',
          confirmClear: 'Do you want to delete all booking records in this browser?'
        },
        contact: {
          kicker: '// EXCLUSIVE BOOKING',
          title: 'Have any questions? Get in touch.',
          subtitle: 'Discover the true aesthetic potential of your automobile. Schedule your private consultation with our technical specialists.',
          cta: 'Start Consultation'
        },
        footer: {
          studioTag: 'Preservation Studio',
          about: 'Far beyond aesthetics, we elevate luxury automobile conservation to a technical art form. Artisanal processes and precise telemetry for every millimeter of your vehicle.',
          navTitle: 'Navigation',
          hoursTitle: 'Hours',
          monFri: 'Monday to Friday',
          monFriHours: '08:00 AM to 07:00 PM',
          sat: 'Saturdays',
          satHours: '08:00 AM to 01:00 PM',
          sun: 'Sundays',
          sunHours: 'Closed (Private Appt)',
          atelierTitle: 'Private Studio',
          cityCountry: 'Florianópolis, SC — Brazil',
          directChannel: 'Direct Channel',
          rights: '© 2026 KRYPTON CAR. All rights reserved.',
          privacy: 'Privacy Terms',
          tech: 'Technical Preservation'
        },
        mobileClean: {
          mode: 'Interaction Mode',
          instruction: 'Swipe your finger to clean the vehicle',
          hint: 'Touch and swipe over the car'
        }
      }
    };

    function getTranslationValue(obj, path) {
      return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
    }

    function t(key) {
      const dict = i18nTranslations[currentLang] || i18nTranslations.es;
      const val = getTranslationValue(dict, key);
      return val !== undefined ? val : key;
    }

    function updateLangSwitcherUI(lang) {
      document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === lang) {
          btn.className = 'lang-btn hoverable px-2 sm:px-2.5 py-1 rounded-full transition-all duration-300 bg-kryptonAmber text-absBlack font-bold';
        } else {
          btn.className = 'lang-btn hoverable px-2 sm:px-2.5 py-1 rounded-full transition-all duration-300 text-mutedPlat hover:text-white';
        }
      });
    }

    // ----------------------------------------------------
    // AGENTE 1: Cursor Customizado & Header Morphing
    // ----------------------------------------------------
    const cursorDot = document.getElementById('custom-cursor');
    const cursorRing = document.getElementById('custom-cursor-ring');
    const header = document.getElementById('main-header');

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let mouseInWindow = false;

    // Atualiza dinamicamente a visibilidade e estilo do cursor baseado na largura e foco
    function updateCursorState() {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop && mouseInWindow) {
        document.documentElement.classList.add('has-custom-cursor');
        if (cursorDot) cursorDot.style.display = 'block';
        if (cursorRing) cursorRing.style.display = 'block';
      } else {
        document.documentElement.classList.remove('has-custom-cursor');
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorRing) cursorRing.style.display = 'none';
      }
    }

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (!mouseInWindow) {
        mouseInWindow = true;
        updateCursorState();
      }
      
      if (cursorDot) {
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
      }
    });

    document.addEventListener('mouseenter', () => {
      mouseInWindow = true;
      updateCursorState();
    });

    document.addEventListener('mouseleave', () => {
      mouseInWindow = false;
      updateCursorState();
    });

    function updateCursorRing() {
      const ease = 0.15;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
      }

      requestAnimationFrame(updateCursorRing);
    }
    requestAnimationFrame(updateCursorRing);

    function setupHovers() {
      const hoverables = document.querySelectorAll('.hoverable');
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursorRing.classList.add('cursor-expand');
        });
        el.addEventListener('mouseleave', () => {
          cursorRing.classList.remove('cursor-expand');
        });
      });
    }
    setupHovers();

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    const magneticBtn = document.getElementById('magnetic-header-btn');
    if (window.innerWidth >= 1024 && magneticBtn) {
      document.addEventListener('mousemove', (e) => {
        const rect = magneticBtn.getBoundingClientRect();
        const btnX = rect.left + rect.width / 2;
        const btnY = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - btnX, e.clientY - btnY);

        if (dist < 40) {
          magneticBtn.style.transform = `translate(${(e.clientX - btnX) * 0.3}px, ${(e.clientY - btnY) * 0.3}px)`;
        } else {
          magneticBtn.style.transform = 'translate(0, 0)';
        }
      });
    }

    const magneticContactBtn = document.getElementById('magnetic-contact-btn');
    if (window.innerWidth >= 1024 && magneticContactBtn) {
      document.addEventListener('mousemove', (e) => {
        const rect = magneticContactBtn.getBoundingClientRect();
        const btnX = rect.left + rect.width / 2;
        const btnY = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - btnX, e.clientY - btnY);

        if (dist < 50) {
          magneticContactBtn.style.transform = `translate(${(e.clientX - btnX) * 0.25}px, ${(e.clientY - btnY) * 0.25}px)`;
        } else {
          magneticContactBtn.style.transform = 'translate(0, 0)';
        }
      });
    }

// ----------------------------------------------------
    // AGENTE 2: Controle da Hero & Limpeza do Carro (Refatorado & Otimizado)
    // ----------------------------------------------------
    
    // Funções Utilitárias Globais de Mapeamento de Imagem
    function getImageMappingParams(w, h, iw, ih) {
      let r = Math.min(w / iw, h / ih);
      let nw = iw * r;
      let nh = ih * r;
      let ar = 1;
      
      if (nw < w) ar = w / nw;
      if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;
      nw *= ar;
      nh *= ar;
      
      const cw = iw / (nw / w);
      const ch = ih / (nh / h);
      
      const cx = (iw - cw) * 0.5;
      const cy = (ih - ch) * 0.5;
      
      return { cx, cy, cw, ch };
    }

    function drawImageProp(ctx, img, x, y, w, h, offsetX = 0.5, offsetY = 0.5) {
      var iw = img.width,
          ih = img.height,
          r = Math.min(w / iw, h / ih),
          nw = iw * r,
          nh = img.height * r,
          cx, cy, cw, ch, ar = 1;
    
      if (nw < w) ar = w / nw;
      if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;
      nw *= ar;
      nh *= ar;
    
      cw = iw / (nw / w);
      ch = ih / (nh / h);
    
      cx = (iw - cw) * offsetX;
      cy = (ih - ch) * offsetY;
    
      cx = Math.max(0, cx);
      cy = Math.max(0, cy);
      cw = Math.min(iw, cw);
      ch = Math.min(ih, ch);
    
      ctx.drawImage(img, cx, cy, cw, ch, x, y, w, h);
    }

    // Classe Reutilizável de Scratch-off
    class ScratchCleaner {
      constructor({
        canvas,
        listenerElement,
        image,
        brushRadius,
        isActive,
        onMove,
        customActiveCheck,
        isMobilePortrait = false
      }) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.listenerElement = listenerElement;
        this.image = image;
        this.brushRadius = brushRadius;
        this.onMove = onMove;
        this.isActive = isActive;
        this.customActiveCheck = customActiveCheck;
        this.isMobilePortrait = isMobilePortrait;

        this.tempCanvas = document.createElement('canvas');
        this.tempCtx = this.tempCanvas.getContext('2d');
        this.maskCanvas = document.createElement('canvas');
        this.maskCtx = this.maskCanvas.getContext('2d');
        this.trailMaskCanvas = document.createElement('canvas');
        this.trailMaskCtx = this.trailMaskCanvas.getContext('2d');

        this.targetX = null;
        this.targetY = null;
        this.brushX = null;
        this.brushY = null;
        this.isMouseMoving = false;
        this.mouseTimeout = null;
        this.trailPoints = [];
        this.animId = null;
        this.isResetting = false;

        this.setupPatternBound = this.setupPattern.bind(this);
        window.addEventListener('resize', this.setupPatternBound);

        this.bindEvents();
      }

      setupPattern() {
        if (!this.image.complete || !this.image.width) return;
        const w = this.canvas.clientWidth;
        const h = this.canvas.clientHeight;
        if (w === 0 || h === 0) return;

        this.canvas.width = w;
        this.canvas.height = h;
        this.tempCanvas.width = w;
        this.tempCanvas.height = h;
        this.maskCanvas.width = w;
        this.maskCanvas.height = h;
        this.trailMaskCanvas.width = w;
        this.trailMaskCanvas.height = h;

        drawImageProp(this.tempCtx, this.image, 0, 0, w, h, 0.5, 0.5);
        this.redrawMask();
      }

      redrawMask() {
        if (!this.maskCtx || !this.image.width) return;
        this.maskCtx.clearRect(0, 0, this.maskCanvas.width, this.maskCanvas.height);
        const w = this.maskCanvas.width;
        const h = this.maskCanvas.height;
        const params = getImageMappingParams(w, h, this.image.width, this.image.height);

        cleanedPaths.forEach(path => {
          const rx = (((path.px * this.image.width) - params.cx) / params.cw) * w;
          const ry = (((path.py * this.image.height) - params.cy) / params.ch) * h;
          const rad = path.r * (w / params.cw);

          const radGrad = this.maskCtx.createRadialGradient(rx, ry, rad * 0.1, rx, ry, rad);
          radGrad.addColorStop(0, 'rgba(0, 0, 0, 1)');
          radGrad.addColorStop(0.3, 'rgba(0, 0, 0, 0.8)');
          radGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.2)');
          radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

          this.maskCtx.fillStyle = radGrad;
          this.maskCtx.beginPath();
          this.maskCtx.arc(rx, ry, rad, 0, Math.PI * 2);
          this.maskCtx.fill();
        });

        this.renderCleanCar();
      }

      renderCleanCar() {
        if (!this.ctx || !this.maskCanvas || !this.trailMaskCanvas || !this.tempCanvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.drawImage(this.maskCanvas, 0, 0);
        this.ctx.globalCompositeOperation = 'source-in';
        this.ctx.drawImage(this.tempCanvas, 0, 0);
        this.ctx.globalCompositeOperation = 'source-over';

        if (this.trailPoints.length > 0) {
          this.trailMaskCtx.clearRect(0, 0, this.trailMaskCanvas.width, this.trailMaskCanvas.height);
          this.trailPoints.forEach(pt => {
            const alpha = pt.life / pt.maxLife;
            this.trailMaskCtx.save();
            const grad = this.trailMaskCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
            grad.addColorStop(0, `rgba(0, 0, 0, ${alpha * 0.7})`);
            grad.addColorStop(0.5, `rgba(0, 0, 0, ${alpha * 0.25})`);
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

            this.trailMaskCtx.fillStyle = grad;
            this.trailMaskCtx.beginPath();
            this.trailMaskCtx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
            this.trailMaskCtx.fill();
            this.trailMaskCtx.globalCompositeOperation = 'source-in';

            const scaleFactor = 1.0 + 0.04 * alpha;
            const maxOffset = 6;
            let dx = pt.vx * 0.2 * alpha;
            let dy = pt.vy * 0.2 * alpha;
            dx = Math.max(-maxOffset, Math.min(maxOffset, dx));
            dy = Math.max(-maxOffset, Math.min(maxOffset, dy));

            this.trailMaskCtx.translate(pt.x, pt.y);
            this.trailMaskCtx.scale(scaleFactor, scaleFactor);
            this.trailMaskCtx.translate(-pt.x + dx, -pt.y + dy);
            this.trailMaskCtx.drawImage(this.tempCanvas, 0, 0);
            this.trailMaskCtx.restore();
          });
          this.ctx.drawImage(this.trailMaskCanvas, 0, 0);
        }
      }

      startLoop() {
        if (!this.animId) {
          this.loop();
        }
      }

      stopLoop() {
        if (this.animId) {
          cancelAnimationFrame(this.animId);
          this.animId = null;
        }
      }

      loop() {
        if (!this.isActive() || (this.customActiveCheck && !this.customActiveCheck())) {
          this.animId = null;
          return;
        }

        const w = this.canvas.width;
        const h = this.canvas.height;

        if (this.targetX !== null && this.targetY !== null) {
          if (this.brushX === null) {
            this.brushX = this.targetX;
            this.brushY = this.targetY;
          }

          const ease = 0.18;
          const dx = this.targetX - this.brushX;
          const dy = this.targetY - this.brushY;

          this.brushX += dx * ease;
          this.brushY += dy * ease;

          const dist = Math.hypot(dx, dy);

          if (this.isMouseMoving && dist > 0.5) {
            const radiusVal = typeof this.brushRadius === 'function' ? this.brushRadius() : this.brushRadius;
            const params = getImageMappingParams(w, h, this.image.width, this.image.height);
            const px_img = (params.cx + (this.brushX / w) * params.cw) / this.image.width;
            const py_img = (params.cy + (this.brushY / h) * params.ch) / this.image.height;
            const r_img = radiusVal * (params.cw / w);

            cleanedPaths.push({
              px: px_img,
              py: py_img,
              r: r_img
            });

            const radGrad = this.maskCtx.createRadialGradient(this.brushX, this.brushY, radiusVal * 0.1, this.brushX, this.brushY, radiusVal);
            radGrad.addColorStop(0, 'rgba(0, 0, 0, 1)');
            radGrad.addColorStop(0.3, 'rgba(0, 0, 0, 0.8)');
            radGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.2)');
            radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

            this.maskCtx.fillStyle = radGrad;
            this.maskCtx.beginPath();
            this.maskCtx.arc(this.brushX, this.brushY, radiusVal, 0, Math.PI * 2);
            this.maskCtx.fill();

            this.trailPoints.push({
              x: this.brushX,
              y: this.brushY,
              vx: dx,
              vy: dy,
              radius: radiusVal * 1.05,
              life: 25,
              maxLife: 25
            });

            if (this.onMove) this.onMove();
          }
        }

        this.trailPoints.forEach(pt => {
          pt.life--;
          pt.radius *= 0.98;
        });
        this.trailPoints = this.trailPoints.filter(pt => pt.life > 0);

        this.renderCleanCar();
        this.animId = requestAnimationFrame(() => this.loop());
      }

      handleMove(clientX, clientY) {
        if (!this.isActive() || this.isResetting) return;

        let x, y;
        if (this.isMobilePortrait && window.innerHeight > window.innerWidth && window.innerWidth < 1024) {
          const rect = this.canvas.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const rx = clientX - cx;
          const ry = clientY - cy;
          x = ry + this.canvas.width / 2;
          y = -rx + this.canvas.height / 2;
        } else {
          const rect = this.canvas.getBoundingClientRect();
          x = clientX - rect.left;
          y = clientY - rect.top;
        }

        if (x < 0 || x > this.canvas.width || y < 0 || y > this.canvas.height) return;

        this.targetX = x;
        this.targetY = y;
        this.isMouseMoving = true;

        if (this.mouseTimeout) clearTimeout(this.mouseTimeout);
        this.mouseTimeout = setTimeout(() => {
          this.isMouseMoving = false;
        }, 150);

        this.startLoop();
      }

      handleRelease() {
        this.isMouseMoving = false;
        this.targetX = null;
        this.targetY = null;
        this.brushX = null;
        this.brushY = null;
      }

      bindEvents() {
        const handleMoveBound = (e) => {
          if (e.touches && e.touches.length > 0) {
            this.handleMove(e.touches[0].clientX, e.touches[0].clientY);
          } else {
            this.handleMove(e.clientX, e.clientY);
          }
        };

        const handleReleaseBound = () => this.handleRelease();

        this.listenerElement.addEventListener('mousemove', handleMoveBound);
        this.listenerElement.addEventListener('touchmove', handleMoveBound, { passive: true });
        this.listenerElement.addEventListener('mouseup', handleReleaseBound);
        this.listenerElement.addEventListener('touchend', handleReleaseBound);
        this.listenerElement.addEventListener('mouseleave', handleReleaseBound);
      }

      reset() {
        if (this.isResetting) return;
        this.isResetting = true;
        
        let fadeFrames = 0;
        const maxFadeFrames = 30;
        
        const fadeOutMask = () => {
          if (!this.maskCtx) return;
          
          this.maskCtx.save();
          this.maskCtx.globalCompositeOperation = 'destination-out';
          this.maskCtx.fillStyle = 'rgba(0, 0, 0, 0.08)';
          this.maskCtx.fillRect(0, 0, this.maskCanvas.width, this.maskCanvas.height);
          this.maskCtx.restore();
          
          this.renderCleanCar();
          
          fadeFrames++;
          if (fadeFrames < maxFadeFrames) {
            requestAnimationFrame(fadeOutMask);
          } else {
            cleanedPaths.length = 0;
            this.maskCtx.clearRect(0, 0, this.maskCanvas.width, this.maskCanvas.height);
            this.renderCleanCar();
            
            this.isResetting = false;
            cleanButtonTriggered = false;
            lastCheckLength = 0;
          }
        };
        
        requestAnimationFrame(fadeOutMask);
      }

      destroy() {
        window.removeEventListener('resize', this.setupPatternBound);
      }
    }

    // Variáveis Globais de Controle de Fluxo
    const heroVideo = document.getElementById('hero-video');
    const heroOverlay = document.getElementById('hero-overlay');
    const cleaningCanvas = document.getElementById('cleaning-canvas');
    const heroSection = document.getElementById('hero');
    
    let cleanImageLoaded = false;
    const cleanImage = new Image();
    cleanImage.src = 'assets/img/limpo desktop.webp';
    
    let cleaningActive = false;
    let cleanedPaths = [];
    
    let introEnded = false;
    let heroVisible = true;
    let cleanButtonTriggered = false;
    let lastCheckLength = 0;

    // Inicialização dos Limpadores (Hero e Popup Mobile)
    let heroCleaner = null;
    let popupCleaner = null;
    
    cleanImage.onload = () => {
      cleanImageLoaded = true;
      if (introEnded) {
        if (heroCleaner) heroCleaner.setupPattern();
        if (popupCleaner) popupCleaner.setupPattern();
      }
    };
    
    if (cleanImage.complete) {
      cleanImageLoaded = true;
    }
    
    const fallbackTimeout = setTimeout(() => {
      if (!introEnded) {
        triggerIntroEnded();
      }
    }, 12000);
    
    function triggerIntroEnded() {
      if (introEnded) return;
      introEnded = true;
      clearTimeout(fallbackTimeout);
      document.body.classList.remove('intro-active');
      cleaningCanvas.style.opacity = '1';
      heroOverlay.style.opacity = '1';
      cleaningActive = true;

      // Inicializa instâncias do limpador
      heroCleaner = new ScratchCleaner({
        canvas: cleaningCanvas,
        listenerElement: heroSection,
        image: cleanImage,
        brushRadius: () => (window.innerWidth < 768 ? 40 : 60),
        isActive: () => cleaningActive && window.innerWidth >= 1024,
        customActiveCheck: () => heroVisible,
        onMove: () => {
          if (cleanedPaths.length - lastCheckLength >= 10) {
            lastCheckLength = cleanedPaths.length;
            checkCleanPercentage();
          }
        }
      });
      heroCleaner.setupPattern();

      setTimeout(() => {
        const title = document.getElementById('hero-title');
        if (title) title.classList.remove('opacity-0', 'translate-y-4');
      }, 400);

      setTimeout(() => {
        const cleanBtn = document.getElementById('open-cleaning-popup-btn');
        if (cleanBtn) cleanBtn.classList.remove('opacity-0', 'translate-y-4');
      }, 1000);
    }
    
    heroVideo.addEventListener('ended', triggerIntroEnded);
    heroSection.addEventListener('click', triggerIntroEnded);
    
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        heroVisible = entry.isIntersecting;
        if (heroVisible && cleaningActive && heroCleaner) {
          heroCleaner.startLoop();
        } else if (!heroVisible && heroCleaner) {
          heroCleaner.stopLoop();
        }
      });
    }, { threshold: 0.05 });
    
    if (heroSection) {
      heroObserver.observe(heroSection);
    }
 
    function checkCleanPercentage() {
      const activeCleaner = popupActive ? popupCleaner : heroCleaner;
      if (!activeCleaner || !activeCleaner.maskCanvas || !activeCleaner.maskCtx) return;
      
      const w = activeCleaner.maskCanvas.width;
      const h = activeCleaner.maskCanvas.height;
      if (w === 0 || h === 0) return;
      
      try {
        const imgData = activeCleaner.maskCtx.getImageData(0, 0, w, h).data;
        let cleaned = 0;
        let total = 0;
        const step = 15;
        
        const startX = Math.floor(w * 0.15);
        const endX = Math.floor(w * 0.85);
        const startY = Math.floor(h * 0.25);
        const endY = Math.floor(h * 0.75);
        
        for (let y = startY; y < endY; y += step) {
          for (let x = startX; x < endX; x += step) {
            const index = (y * w + x) * 4 + 3;
            if (index < imgData.length) {
              total++;
              if (imgData[index] > 50) {
                cleaned++;
              }
            }
          }
        }
        
        const pct = cleaned / total;
        
        if (pct > 0.05 && !cleanButtonTriggered) {
          cleanButtonTriggered = true;
          const btnContainer = document.getElementById('reset-dirty-container');
          if (btnContainer) {
            btnContainer.classList.remove('opacity-0', 'pointer-events-none');
          }
        }
      } catch (e) {
        console.warn("Erro ao ler pixels do canvas de máscara, ativando fallback CORS:", e);
        if (cleanedPaths.length > 15 && !cleanButtonTriggered) {
          cleanButtonTriggered = true;
          const btnContainer = document.getElementById('reset-dirty-container');
          if (btnContainer) {
            btnContainer.classList.remove('opacity-0', 'pointer-events-none');
          }
        }
      }
    }
 
    document.getElementById('reset-dirty-btn').addEventListener('click', () => {
      const btnContainer = document.getElementById('reset-dirty-container');
      if (btnContainer) {
        btnContainer.classList.add('opacity-0', 'pointer-events-none');
      }
      if (heroCleaner) {
        heroCleaner.reset();
      }
    });

    // ----------------------------------------------------
    // POPUP DE LIMPEZA INTERATIVA (MOBILE ONLY)
    // ----------------------------------------------------
    const openPopupBtn = document.getElementById('open-cleaning-popup-btn');
    const modalCleaning = document.getElementById('modal-cleaning');
    const btnCloseCleaning = document.getElementById('btn-close-cleaning');
    const popupResetBtn = document.getElementById('popup-reset-btn');
    const popupCanvas = document.getElementById('popup-cleaning-canvas');

    let popupActive = false;

    // Abrir o Modal de Limpeza
    openPopupBtn.addEventListener('click', () => {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('popup-active');
      
      modalCleaning.classList.remove('hidden');
      setTimeout(() => {
        modalCleaning.classList.replace('opacity-0', 'opacity-100');
        modalCleaning.classList.replace('pointer-events-none', 'pointer-events-auto');
      }, 50);

      popupActive = true;

      if (!popupCleaner) {
        popupCleaner = new ScratchCleaner({
          canvas: popupCanvas,
          listenerElement: popupCanvas,
          image: cleanImage,
          brushRadius: 45,
          isActive: () => popupActive,
          isMobilePortrait: true,
          onMove: () => {
            if (cleanedPaths.length - lastCheckLength >= 10) {
              lastCheckLength = cleanedPaths.length;
              checkCleanPercentage();
            }
          }
        });
      }
      popupCleaner.setupPattern();
      popupCleaner.startLoop();
    });

    // Fechar o Modal de Limpeza
    function closeCleaningPopup() {
      modalCleaning.classList.replace('opacity-100', 'opacity-0');
      modalCleaning.classList.replace('pointer-events-auto', 'pointer-events-none');
      document.body.classList.remove('popup-active');
      
      setTimeout(() => {
        modalCleaning.classList.add('hidden');
      }, 500);

      popupActive = false;
      if (popupCleaner) {
        popupCleaner.stopLoop();
      }

      document.body.style.overflow = '';

      if (heroCleaner) {
        heroCleaner.redrawMask();
        checkCleanPercentage();
      }
    }

    btnCloseCleaning.addEventListener('click', closeCleaningPopup);

    // Botão de resetar no popup
    popupResetBtn.addEventListener('click', () => {
      cleanedPaths.length = 0;
      if (popupCleaner) {
        popupCleaner.maskCtx.clearRect(0, 0, popupCleaner.maskCanvas.width, popupCleaner.maskCanvas.height);
        popupCleaner.renderCleanCar();
      }
      
      if (heroCleaner) {
        heroCleaner.maskCtx.clearRect(0, 0, heroCleaner.maskCanvas.width, heroCleaner.maskCanvas.height);
        heroCleaner.renderCleanCar();
      }
      cleanButtonTriggered = false;
      lastCheckLength = 0;
      const btnContainer = document.getElementById('reset-dirty-container');
      if (btnContainer) {
        btnContainer.classList.add('opacity-0', 'pointer-events-none');
      }
    });
    // ----------------------------------------------------
    // AGENTE 3: O Manifesto (Dobra 2)
    // ----------------------------------------------------
    const manifestoTextContainer = document.getElementById('manifesto-text-container');
    const manifestoSec = document.getElementById('manifesto');
 
    function buildManifesto() {
      if (!manifestoTextContainer) return;
      manifestoTextContainer.innerHTML = '';
      const words = t('manifesto.copy').split(' ');
      words.forEach((w, i) => {
        const span = document.createElement('span');
        span.textContent = w + ' ';
        span.className = 'word-span inline-block text-zinc-800 hoverable mr-2';
        span.dataset.wordIndex = i;
        manifestoTextContainer.appendChild(span);
      });
      setupHovers();
    }

    function updateManifestoScrollColors() {
      if (!manifestoSec || !manifestoTextContainer) return;
      const rect = manifestoSec.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      const start = viewHeight * 0.50;
      const end = viewHeight * 0.15;
      
      const totalRange = start - end;
      let progress = 0;
      
      if (rect.top <= start && rect.bottom >= end) {
        const positionInFocus = rect.top - end;
        progress = 1 - (positionInFocus / totalRange);
        progress = Math.max(0, Math.min(1, progress));
      } else if (rect.top > start) {
        progress = 0;
      } else if (rect.bottom < end) {
        progress = 1;
      }
 
      const spans = manifestoTextContainer.querySelectorAll('span');
      const activeIdx = Math.floor(progress * spans.length);
 
      spans.forEach((span, idx) => {
        if (idx < activeIdx) {
          span.style.color = '#DA6815'; // Cobre
          span.style.transform = 'scale(1.0)';
        } else if (idx === activeIdx) {
          span.style.color = '#FFFFFF'; // Foco Branco
          span.style.transform = 'scale(1.05)';
        } else {
          span.style.color = '#1A1A1C'; // Cinza escuro
          span.style.transform = 'scale(1.0)';
        }
      });
    }

    window.addEventListener('scroll', updateManifestoScrollColors);
 
    function switchTab(tabId) {
      activeManifestoTab = tabId;
      const btnArtesanal = document.getElementById('tab-btn-artesanal');
      const btnPremium = document.getElementById('tab-btn-premium');
      const tabContent = document.getElementById('tab-content-text');
      if (!tabContent) return;
 
      tabContent.style.opacity = '0';
 
      setTimeout(() => {
        tabContent.textContent = tabId === 'artesanal' ? t('manifesto.tabTextArtesanal') : t('manifesto.tabTextPremium');
        if (tabId === 'artesanal') {
          if (btnArtesanal) btnArtesanal.className = 'hoverable pb-4 border-b-2 border-kryptonAmber text-white transition-all';
          if (btnPremium) btnPremium.className = 'hoverable pb-4 border-b-2 border-transparent text-mutedPlat hover:text-white transition-all';
        } else {
          if (btnPremium) btnPremium.className = 'hoverable pb-4 border-b-2 border-kryptonAmber text-white transition-all';
          if (btnArtesanal) btnArtesanal.className = 'hoverable pb-4 border-b-2 border-transparent text-mutedPlat hover:text-white transition-all';
        }
        tabContent.style.opacity = '1';
      }, 300);
    }

    // ----------------------------------------------------
    // AGENTE 4: Inspeção Interativa / Anatomia (Dobra 3)
    // ----------------------------------------------------
    const anatomiaSec = document.getElementById('anatomia');
    const anatomiaCarWrapper = document.getElementById('anatomia-car-wrapper');

    function toggleHotspotPopover(event, id) {
      event.stopPropagation();
      const popover = document.getElementById('popover-' + id);
      if (!popover) return;
      const isActive = popover.classList.contains('active');
      
      closeAllPopovers();
      
      if (!isActive) {
        popover.classList.add('active');
      }
    }

    function closeAllPopovers() {
      const popovers = document.querySelectorAll('.hotspot-popover');
      popovers.forEach(p => p.classList.remove('active'));
    }

    document.addEventListener('click', () => {
      closeAllPopovers();
    });

    window.addEventListener('scroll', () => {
      if (!anatomiaSec || !anatomiaCarWrapper) return;
      const rect = anatomiaSec.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      const startScroll = viewHeight;
      const endScroll = 0;
      
      if (rect.top <= startScroll && rect.bottom >= 0) {
        let progress = (startScroll - rect.top) / (startScroll - endScroll);
        progress = Math.max(0, Math.min(1, progress));
        
        const isMobile = window.innerWidth < 1024;
        
        if (isMobile) {
          const translateY = 40 - (progress * 40); // vai de 40vh a 0 (parando no centro exato de top: 55%)
          anatomiaCarWrapper.style.transform = 'translate3d(-50%, ' + translateY + 'vh, 0) rotate(-90deg)';
        } else {
          const translateX = -100 + (progress * 100);
          anatomiaCarWrapper.style.transform = 'translate3d(' + translateX + 'vw, 0, 0)';
        }
        
        if (progress >= 0.95) {
          anatomiaSec.classList.add('car-centered');
        } else {
          anatomiaSec.classList.remove('car-centered');
          closeAllPopovers();
        }
      }
    });

    // ----------------------------------------------------
    // AGENTE 5: Rodapé & QA Fallbacks
    // ----------------------------------------------------
    const scrollBtn = document.getElementById('scroll-to-top');
    
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      if (window.innerWidth >= 1024) {
        document.addEventListener('mousemove', (e) => {
          const rect = scrollBtn.getBoundingClientRect();
          const btnX = rect.left + rect.width / 2;
          const btnY = rect.top + rect.height / 2;
          const dist = Math.hypot(e.clientX - btnX, e.clientY - btnY);

          if (dist < 45) {
            scrollBtn.style.transform = `translate(${(e.clientX - btnX) * 0.3}px, ${(e.clientY - btnY) * 0.3}px)`;
          } else {
            scrollBtn.style.transform = 'translate(0, 0)';
          }
        });
      }
    }

    function handleMobileFallbacks() {
      if (typeof updateCursorState === 'function') {
        updateCursorState();
      }
      
      if (window.innerWidth < 1024) {
        setTimeout(() => {
          const container = document.getElementById('manifesto-text-container');
          if (container) {
            const spans = container.querySelectorAll('span');
            spans.forEach(span => {
              span.style.color = '#DA6815';
            });
          }
        }, 300);
      }
    }

    window.addEventListener('resize', handleMobileFallbacks);
    handleMobileFallbacks();

    // ----------------------------------------------------
    // AGENTE ADICIONAL: Vídeo Loop Cinematográfico
    // ----------------------------------------------------
    const videoSec = document.getElementById('experiencia-cinema');
    const videoContainer = document.getElementById('video-container');
    const loopVideoDesktop = document.getElementById('loop-video-desktop');
    const loopVideoMobile = document.getElementById('loop-video-mobile');

    let videoInitialized = false;

    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const isMobile = window.innerWidth < 768;
        const activeVideo = isMobile ? loopVideoMobile : loopVideoDesktop;
        const inactiveVideo = isMobile ? loopVideoDesktop : loopVideoMobile;

        if (entry.isIntersecting) {
          // Ativa o efeito visual de revelação suave na primeira aparição
          if (!videoInitialized) {
            videoContainer.classList.remove('opacity-0', 'scale-105', 'blur-md');
            videoInitialized = true;
          }

          // Garante que o vídeo inativo está pausado
          inactiveVideo.pause();

          // Dá play no vídeo correto
          activeVideo.play().catch(err => {
            console.log("Autoplay bloqueado ou falha na reprodução:", err);
          });
        } else {
          // Pausa os vídeos quando saem da tela para economizar bateria e processamento
          if (videoInitialized) {
            loopVideoDesktop.pause();
            loopVideoMobile.pause();
          }
        }
      });
    }, {
      threshold: 0.15
    });

    if (videoSec) {
      videoObserver.observe(videoSec);
    }

    // ----------------------------------------------------
    // AGENTE ADICIONAL: Seção de Feedbacks (Parallax & Fade-In)
    // ----------------------------------------------------
    const feedbackBg = document.getElementById('feedback-bg');
    const feedbackSec = document.getElementById('feedbacks');
    const feedbackCards = document.querySelectorAll('.feedback-card');
    const avatarBtns = document.querySelectorAll('.avatar-btn');

    let currentFeedbackIndex = 0;
    let feedbackInterval = null;

    // 1. Efeito Parallax Vertical Otimizado (Centralizado)
    function handleFeedbackParallax() {
      if (!feedbackSec || !feedbackBg) return;

      const rect = feedbackSec.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      // Só calcula se a seção estiver minimamente visível na tela
      if (rect.top <= viewHeight && rect.bottom >= 0) {
        // Calcula a porcentagem de scroll da seção
        const totalDistance = viewHeight + rect.height;
        const scrolledDistance = viewHeight - rect.top;
        const scrollPercent = scrolledDistance / totalDistance;

        // Deslocamento Y suave adaptado para posicionamento absoluto -50%
        const translateY = (scrollPercent - 0.5) * 160; // de -80px a 80px
        feedbackBg.style.transform = `translate3d(-50%, calc(-50% + ${translateY}px), 0)`;
      }
    }

    window.addEventListener('scroll', handleFeedbackParallax);

    // 2. Alternador de Depoimentos (Fade-In & Scale)
    function setFeedback(index) {
      if (index === currentFeedbackIndex) return;

      const currentCard = feedbackCards[currentFeedbackIndex];
      const nextCard = feedbackCards[index];
      const currentAvatar = avatarBtns[currentFeedbackIndex];
      const nextAvatar = avatarBtns[index];

      // Oculta o depoimento antigo
      currentCard.classList.replace('opacity-100', 'opacity-0');
      currentCard.classList.replace('scale-100', 'scale-95');
      currentCard.classList.add('translate-y-2', 'pointer-events-none');

      // Exibe o novo depoimento
      nextCard.classList.remove('pointer-events-none', 'translate-y-2');
      // Pequeno timeout para garantir a transição de opacidade/escala fluida
      setTimeout(() => {
        nextCard.classList.replace('opacity-0', 'opacity-100');
        nextCard.classList.replace('scale-95', 'scale-100');
      }, 50);

      // Atualiza o estilo dos seletores em abas horizontais (ativo / inativo)
      currentAvatar.className = 'hoverable avatar-btn pb-1 border-b-2 border-transparent text-mutedPlat hover:text-white transition-all duration-300 outline-none';
      nextAvatar.className = 'hoverable avatar-btn pb-1 border-b-2 border-kryptonAmber text-white transition-all duration-300 outline-none';

      currentFeedbackIndex = index;

      // Reinicia o autoplay após interação do usuário para dar mais tempo de leitura
      startFeedbackAutoplay();
    }

    // 3. Autoplay de Feedbacks
    function startFeedbackAutoplay() {
      stopFeedbackAutoplay();
      feedbackInterval = setInterval(() => {
        let nextIndex = (currentFeedbackIndex + 1) % feedbackCards.length;
        setFeedback(nextIndex);
      }, 7000); // 7 segundos
    }

    function stopFeedbackAutoplay() {
      if (feedbackInterval) {
        clearInterval(feedbackInterval);
      }
    }

    // ----------------------------------------------------
    // AGENTE ADICIONAL: Slotty Cockpit Controller (Agendamento)
    // ----------------------------------------------------
    const inpNome = document.getElementById('inp-nome');
    const inpSobrenome = document.getElementById('inp-sobrenome');
    const inpEmail = document.getElementById('inp-email');
    const inpTelefone = document.getElementById('inp-telefone');
    const selServico = document.getElementById('sel-servico');
    const selProfissional = document.getElementById('sel-profissional');
    
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarGrid = document.getElementById('calendar-grid');
    const hoursGrid = document.getElementById('hours-grid');
    
    const btnPrevMonth = document.getElementById('btn-prev-month');
    const btnNextMonth = document.getElementById('btn-next-month');
    
    const gaugeCircle = document.getElementById('status-gauge-circle');
    const gaugePercent = document.getElementById('gauge-percent');
    const gaugeStatusText = document.getElementById('gauge-status-text');
    
    const checkPilot = document.getElementById('check-pilot').querySelector('.status-indicator');
    const checkCalib = document.getElementById('check-calib').querySelector('.status-indicator');
    const checkAgenda = document.getElementById('check-agenda').querySelector('.status-indicator');
    
    const btnEngineStart = document.getElementById('btn-engine-start');
    const btnShowMyBookings = document.getElementById('btn-show-my-bookings');
    
    const cockpitPanel = document.getElementById('cockpit-panel');
    const voucherPanel = document.getElementById('voucher-panel');
    
    const vouchNome = document.getElementById('vouch-nome');
    const vouchServico = document.getElementById('vouch-servico');
    const vouchProfissional = document.getElementById('vouch-profissional');
    const vouchDataHora = document.getElementById('vouch-data-hora');
    
    const btnVoucherNew = document.getElementById('btn-voucher-new');
    const btnVoucherDownload = document.getElementById('btn-voucher-download');
    
    const modalBookings = document.getElementById('modal-bookings');
    const btnCloseBookings = document.getElementById('btn-close-bookings');
    const bookingsListBody = document.getElementById('bookings-list-body');
    const noBookingsMessage = document.getElementById('no-bookings-message');
    const btnClearBookings = document.getElementById('btn-clear-bookings');

    const todayDate = new Date();
    let currentYear = todayDate.getFullYear();
    let currentMonthIndex = todayDate.getMonth();
    let selectedDate = null;
    let selectedHour = null;
    
    function getServiceName(serviceKey) {
      if (!serviceKey) return '';
      return t(`booking.services.${serviceKey}`);
    }

    const professionalsMap = {
      marcus: "Marcos",
      helena: "Helena",
      dante: "Thiago"
    };

    const professionalsByService = {
      vitrificacao: [
        { id: "marcus", name: "Marcos" },
        { id: "dante", name: "Thiago" }
      ],
      correcao: [
        { id: "marcus", name: "Marcos" },
        { id: "dante", name: "Thiago" }
      ],
      detalhamento: [
        { id: "helena", name: "Helena" },
        { id: "dante", name: "Thiago" }
      ]
    };

    // 1. Controle de Dropdowns Dependentes Customizados
    function initCustomDropdowns() {
      const dropdowns = ['custom-select-servico', 'custom-select-profissional'];
      
      dropdowns.forEach(id => {
        const container = document.getElementById(id);
        if (!container) return;
        
        const trigger = container.querySelector('.dropdown-trigger');
        const list = container.querySelector('.options-container');
        const select = container.querySelector('select');
        
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          if (trigger.hasAttribute('disabled')) return;
          
          document.querySelectorAll('.options-container').forEach(c => {
            if (c !== list) c.classList.add('hidden');
          });
          list.classList.toggle('hidden');
        });
        
        container.addEventListener('click', (e) => {
          const option = e.target.closest('.option-item');
          if (!option) return;
          
          const val = option.dataset.value;
          select.value = val;
          
          const textSpan = trigger.querySelector('.selected-text');
          textSpan.textContent = option.textContent;
          textSpan.classList.remove('text-zinc-500');
          textSpan.classList.add('text-white');
          
          list.classList.add('hidden');
          select.dispatchEvent(new Event('change'));
        });
      });
      
      document.addEventListener('click', () => {
        document.querySelectorAll('.options-container').forEach(c => c.classList.add('hidden'));
      });
    }

    selServico.addEventListener('change', () => {
      const val = selServico.value;
      selProfissional.innerHTML = `<option value="" disabled selected>${t('booking.selectProPh')}</option>`;
      
      const profContainer = document.getElementById('custom-select-profissional');
      if (!profContainer) return;
      
      const profTrigger = profContainer.querySelector('.dropdown-trigger');
      const profList = profContainer.querySelector('.options-container');
      const profText = profTrigger.querySelector('.selected-text');
      
      profList.innerHTML = '';
      
      if (val && professionalsByService[val]) {
        selProfissional.removeAttribute('disabled');
        profTrigger.removeAttribute('disabled');
        profTrigger.classList.remove('opacity-50', 'cursor-not-allowed');
        
        profText.textContent = t('booking.selectProPh');
        profText.className = "selected-text text-zinc-500";
        
        professionalsByService[val].forEach(p => {
          const opt = document.createElement('option');
          opt.value = p.id;
          opt.textContent = p.name;
          selProfissional.appendChild(opt);
          
          const div = document.createElement('div');
          div.className = 'option-item py-2.5 px-4 text-xs text-white/80 hover:bg-kryptonAmber hover:text-black cursor-pointer transition-all';
          div.dataset.value = p.id;
          div.textContent = p.name;
          profList.appendChild(div);
        });
      } else {
        selProfissional.setAttribute('disabled', 'true');
        profTrigger.setAttribute('disabled', 'true');
        profTrigger.classList.add('opacity-50', 'cursor-not-allowed');
        profText.textContent = t('booking.selectProFirstPh');
        profText.className = "selected-text text-zinc-500";
      }
      
      validateTelemetry();
    });

    selProfissional.addEventListener('change', validateTelemetry);

    // 2. Lógica do Calendário
    function renderCalendar() {
      if (!calendarGrid) return;
      calendarGrid.innerHTML = '';
      
      const months = t('calendar.months');
      calendarMonthYear.textContent = `${months[currentMonthIndex]} ${currentYear}`;
      
      const firstDayIndex = new Date(currentYear, currentMonthIndex, 1).getDay();
      const totalDays = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
      
      const today = new Date();
      // Ajuste para testes ou fuso fixo de 2026 se necessário, mas faremos dinâmico
      const comparisonDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      // Preencher espaços vazios do início do mês
      for (let i = 0; i < firstDayIndex; i++) {
        const emptyCell = document.createElement('div');
        calendarGrid.appendChild(emptyCell);
      }
      
      // Preencher os dias do mês
      for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.textContent = day;
        cell.className = 'hoverable cockpit-calendar-day py-2 rounded text-white/70 bg-transparent text-[11px] focus:outline-none';
        
        const cellDate = new Date(currentYear, currentMonthIndex, day);
        
        // Bloquear dias anteriores a hoje
        if (cellDate < comparisonDate) {
          cell.classList.add('disabled');
          cell.disabled = true;
        } else {
          cell.addEventListener('click', () => {
            selectDay(day, cell);
          });
          
          if (selectedDate && 
              selectedDate.day === day && 
              selectedDate.month === currentMonthIndex && 
              selectedDate.year === currentYear) {
            cell.classList.add('selected');
          }
        }
        
        calendarGrid.appendChild(cell);
      }
      
      setupHovers();
    }

    function selectDay(day, element) {
      document.querySelectorAll('.cockpit-calendar-day').forEach(el => el.classList.remove('selected'));
      element.classList.add('selected');
      
      selectedDate = {
        day: day,
        month: currentMonthIndex,
        year: currentYear
      };
      
      selectedHour = null; // Reinicia hora ao mudar o dia
      renderHours();
      validateTelemetry();
    }

    btnPrevMonth.addEventListener('click', () => {
      currentMonthIndex--;
      if (currentMonthIndex < 0) {
        currentMonthIndex = 11;
        currentYear--;
      }
      renderCalendar();
    });

    btnNextMonth.addEventListener('click', () => {
      currentMonthIndex++;
      if (currentMonthIndex > 11) {
        currentMonthIndex = 0;
        currentYear++;
      }
      renderCalendar();
    });

    // 3. Lógica de Slots de Horários
    const availableHours = ["09:00", "11:00", "14:00", "16:30", "19:00"];

    function renderHours() {
      hoursGrid.innerHTML = '';
      
      if (!selectedDate) {
        hoursGrid.innerHTML = `<div class="text-[10px] font-title text-mutedPlat p-3 border border-white/5 rounded-lg text-center">${t('booking.selectProDateHint')}</div>`;
        return;
      }

      // Simulação: Horários pares ou ímpares de dias ficam reservados para simular ocupação
      availableHours.forEach((hour) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hoverable py-2 px-3 border rounded text-[10px] uppercase font-title transition-all duration-300 flex flex-col items-center justify-center gap-0.5 focus:outline-none';
        
        // Simulação de horário ocupado (ex: 11h e 19h no Marcus, ou regras com base no dia)
        const isReserved = (selectedDate.day % 2 === 0 && (hour === "11:00" || hour === "19:00")) || 
                           (selectedDate.day % 3 === 0 && (hour === "14:00"));
        
        if (isReserved) {
          btn.className += ' border-white/5 bg-transparent text-white/20 cursor-not-allowed';
          btn.disabled = true;
          btn.innerHTML = `
            <span>${hour}</span>
            <span class="text-[6px] tracking-wider text-white/10 uppercase">${t('booking.hourReserved')}</span>
          `;
        } else {
          const isSelected = selectedHour === hour;
          if (isSelected) {
            btn.className += ' border-kryptonAmber bg-kryptonAmber/10 text-[#DA6815] shadow-[0_0_10px_rgba(218,104,21,0.15)]';
          } else {
            btn.className += ' border-white/10 hover:border-kryptonAmber/50 hover:bg-white/5 text-white/70';
          }
          
          btn.innerHTML = `
            <span>${hour}</span>
            <span class="text-[6px] tracking-wider text-emerald-500 uppercase font-semibold">${t('booking.hourAvailable')}</span>
          `;
          
          btn.addEventListener('click', () => {
            selectHour(hour);
          });
        }
        
        hoursGrid.appendChild(btn);
      });
      
      setupHovers();
    }

    function selectHour(hour) {
      selectedHour = hour;
      renderHours();
      validateTelemetry();
    }

    // 4. Validação e Feedback do Formulário (Gauge Telemetria)
    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    }

    function validateTelemetry() {
      const isNomeValid = inpNome.value.trim().length > 1;
      const isSobrenomeValid = inpSobrenome.value.trim().length > 1;
      const isEmailValid = validateEmail(inpEmail.value);
      const isTelefoneValid = inpTelefone.value.trim().replace(/\D/g, '').length >= 10;
      
      const isServicoValid = selServico.value !== "";
      const isProfissionalValid = selProfissional.value !== "";
      const isCalibValid = isServicoValid && isProfissionalValid;
      
      const isDateValid = selectedDate !== null;
      const isHourValid = selectedHour !== null;
      const isAgendaValid = isDateValid && isHourValid;

      // Atualiza os indicadores textuais da direita
      let pilotCount = (isNomeValid ? 1 : 0) + (isSobrenomeValid ? 1 : 0) + (isEmailValid ? 1 : 0) + (isTelefoneValid ? 1 : 0);
      if (pilotCount === 4) {
        checkPilot.textContent = t('booking.statusStable');
        checkPilot.className = "status-indicator text-emerald-500 font-semibold";
      } else if (pilotCount > 0) {
        checkPilot.textContent = `${t('booking.statusPartial')} (${pilotCount}/4)`;
        checkPilot.className = "status-indicator text-yellow-500 font-semibold";
      } else {
        checkPilot.textContent = t('booking.statusPending');
        checkPilot.className = "status-indicator text-red-500";
      }

      let calibCount = (isServicoValid ? 1 : 0) + (isProfissionalValid ? 1 : 0);
      if (calibCount === 2) {
        checkCalib.textContent = t('booking.statusCalibrated');
        checkCalib.className = "status-indicator text-emerald-500 font-semibold";
      } else if (calibCount > 0) {
        checkCalib.textContent = `${t('booking.statusPartial')} (1/2)`;
        checkCalib.className = "status-indicator text-yellow-500 font-semibold";
      } else {
        checkCalib.textContent = t('booking.statusPending');
        checkCalib.className = "status-indicator text-red-500";
      }

      let agendaCount = (isDateValid ? 1 : 0) + (isHourValid ? 1 : 0);
      if (agendaCount === 2) {
        checkAgenda.textContent = t('booking.statusScheduled');
        checkAgenda.className = "status-indicator text-emerald-500 font-semibold";
      } else if (agendaCount > 0) {
        checkAgenda.textContent = `${t('booking.statusPartial')} (1/2)`;
        checkAgenda.className = "status-indicator text-yellow-500 font-semibold";
      } else {
        checkAgenda.textContent = t('booking.statusPending');
        checkAgenda.className = "status-indicator text-red-500";
      }

      // Calcula porcentagem do progresso com base nos 8 parâmetros individuais
      let itemsValidCount = 0;
      if (isNomeValid) itemsValidCount++;
      if (isSobrenomeValid) itemsValidCount++;
      if (isEmailValid) itemsValidCount++;
      if (isTelefoneValid) itemsValidCount++;
      if (isServicoValid) itemsValidCount++;
      if (isProfissionalValid) itemsValidCount++;
      if (isDateValid) itemsValidCount++;
      if (isHourValid) itemsValidCount++;

      let pct = Math.round((itemsValidCount / 8) * 100);

      gaugePercent.textContent = pct + "%";
      
      // Circunferência do círculo = 2 * Math.PI * 42 = 263.89
      const circ = 263.89;
      const offset = circ - (pct / 100 * circ);
      gaugeCircle.style.strokeDashoffset = offset;

      // Status visual do Gauge
      if (pct === 0) {
        gaugeCircle.setAttribute('stroke', '#DA6815');
        gaugeStatusText.textContent = t('booking.gaugeCalib');
        gaugeStatusText.className = "font-title text-[7px] text-kryptonAmber tracking-[0.1em] uppercase font-semibold";
        btnEngineStart.style.animation = 'led-glow 3s infinite ease-in-out';
      } else if (pct < 100) {
        gaugeCircle.setAttribute('stroke', '#DA6815');
        gaugeStatusText.textContent = t('booking.gaugeTuning');
        gaugeStatusText.className = "font-title text-[7px] text-yellow-500 tracking-[0.1em] uppercase font-semibold";
        btnEngineStart.style.animation = 'led-glow 3s infinite ease-in-out';
      } else {
        // Telemetria 100% Completa
        gaugeCircle.setAttribute('stroke', '#10B981'); // Verde esmeralda
        gaugeStatusText.textContent = t('booking.gaugeReady');
        gaugeStatusText.className = "font-title text-[7px] text-emerald-500 tracking-[0.1em] uppercase font-semibold animate-pulse";
        
        // Efeito de pulso rápido no botão de ignição para indicar pronto
        btnEngineStart.style.animation = 'led-glow 1s infinite ease-in-out';
      }

      return pct === 100;
    }

    // Ouvintes de digitação
    [inpNome, inpSobrenome, inpEmail].forEach(input => {
      input.addEventListener('input', validateTelemetry);
    });

    inpTelefone.addEventListener('input', (e) => {
      let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
      e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
      validateTelemetry();
    });

    // 5. Acionador do Botão de Ignição (Engine Start)
    btnEngineStart.addEventListener('click', () => {
      const isReady = validateTelemetry();
      
      if (!isReady) {
        // Vibração física do painel indicando erro
        cockpitPanel.classList.add('animate-shake');
        setTimeout(() => {
          cockpitPanel.classList.remove('animate-shake');
        }, 400);
        return;
      }

      // Ignição autorizada! Efeito flicker visual no painel
      cockpitPanel.classList.add('animate-flicker');
      btnEngineStart.setAttribute('disabled', 'true');
      
      setTimeout(() => {
        cockpitPanel.classList.remove('animate-flicker');
        btnEngineStart.removeAttribute('disabled');
        
        // Criar agendamento
        const resId = 'KRP-' + Math.floor(Math.random() * 90000 + 10000);
        const months = t('calendar.months');
        const dateFmt = getTranslationValue(i18nTranslations[currentLang], 'calendar.dateFormat');
        const dataFormatada = dateFmt(selectedDate.day, months[selectedDate.month], selectedDate.year);
        const reserva = {
          id: resId,
          nome: inpNome.value.trim(),
          sobrenome: inpSobrenome.value.trim(),
          email: inpEmail.value.trim(),
          telefone: inpTelefone.value.trim(),
          servico: selServico.value,
          profissional: selProfissional.value,
          data: dataFormatada,
          hora: selectedHour,
          timestamp: Date.now()
        };

        // Salvar localmente
        let currentBookings = JSON.parse(localStorage.getItem('krypton_bookings')) || [];
        currentBookings.push(reserva);
        localStorage.setItem('krypton_bookings', JSON.stringify(currentBookings));

        // Preencher dados no Voucher
        vouchNome.textContent = `${reserva.nome} ${reserva.sobrenome}`;
        vouchServico.textContent = getServiceName(reserva.servico);
        vouchProfissional.textContent = professionalsMap[reserva.profissional];
        vouchDataHora.textContent = `${reserva.data} ${t('calendar.atTime')} ${reserva.hora}`;

        // Transição de painéis
        cockpitPanel.classList.add('hidden');
        voucherPanel.classList.remove('hidden');
        setTimeout(() => {
          voucherPanel.classList.replace('opacity-0', 'opacity-100');
          voucherPanel.classList.replace('scale-95', 'scale-100');
          // Rola suavemente a página de volta ao topo da seção de agendamento
          document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
        }, 50);

        setupHovers();
      }, 800);
    });

    // Resetar formulário após confirmação
    function resetCockpitForm() {
      inpNome.value = '';
      inpSobrenome.value = '';
      inpEmail.value = '';
      inpTelefone.value = '';
      selServico.value = '';
      selProfissional.value = '';
      selProfissional.setAttribute('disabled', 'true');
      selectedDate = null;
      selectedHour = null;
      
      const servTriggerText = document.getElementById('custom-select-servico').querySelector('.selected-text');
      if (servTriggerText) {
        servTriggerText.textContent = t('booking.selectServicePh');
        servTriggerText.className = "selected-text text-zinc-500";
      }
      
      const profContainer = document.getElementById('custom-select-profissional');
      if (profContainer) {
        const profTrigger = profContainer.querySelector('.dropdown-trigger');
        const profTriggerText = profTrigger.querySelector('.selected-text');
        profTrigger.setAttribute('disabled', 'true');
        profTrigger.classList.add('opacity-50', 'cursor-not-allowed');
        profTriggerText.textContent = t('booking.selectProFirstPh');
        profTriggerText.className = "selected-text text-zinc-500";
      }
      
      document.querySelectorAll('.cockpit-calendar-day').forEach(el => el.classList.remove('selected'));
      renderHours();
      validateTelemetry();

      voucherPanel.classList.replace('opacity-100', 'opacity-0');
      voucherPanel.classList.replace('scale-100', 'scale-95');
      
      setTimeout(() => {
        voucherPanel.classList.add('hidden');
        cockpitPanel.classList.remove('hidden');
      }, 600);
    }

    btnVoucherNew.addEventListener('click', resetCockpitForm);
    btnVoucherDownload.addEventListener('click', resetCockpitForm);

    // 6. Lógica de Consulta: Meus Agendamentos
    function showBookingsModal() {
      const bookings = JSON.parse(localStorage.getItem('krypton_bookings')) || [];
      bookingsListBody.innerHTML = '';
      
      if (bookings.length === 0) {
        noBookingsMessage.classList.remove('hidden');
      } else {
        noBookingsMessage.classList.add('hidden');
        bookings.forEach(b => {
          const tr = document.createElement('tr');
          tr.className = 'border-b border-white/5 hover:bg-white/5 transition-all';
          tr.innerHTML = `
            <td class="py-3 font-body text-white font-medium">${getServiceName(b.servico) || b.servico}</td>
            <td class="py-3 font-body">${professionalsMap[b.profissional] || b.profissional}</td>
            <td class="py-3 font-body">${b.data} ${t('calendar.atTime')} ${b.hora}</td>
            <td class="py-3 text-right">
              <button onclick="cancelBooking('${b.id}')" class="hoverable px-2.5 py-1 border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-red-500 rounded text-[9px] font-title uppercase tracking-widest transition-all">${t('modalBookings.cancelBtn')}</button>
            </td>
          `;
          bookingsListBody.appendChild(tr);
        });
      }

      modalBookings.classList.remove('hidden');
      setTimeout(() => {
        modalBookings.classList.replace('opacity-0', 'opacity-100');
        modalBookings.classList.replace('pointer-events-none', 'pointer-events-auto');
        modalBookings.querySelector('.scale-95').classList.replace('scale-95', 'scale-100');
      }, 50);

      setupHovers();
    }

    function hideBookingsModal() {
      modalBookings.classList.replace('opacity-100', 'opacity-0');
      modalBookings.classList.replace('pointer-events-auto', 'pointer-events-none');
      const modalContent = modalBookings.querySelector('.scale-100');
      if (modalContent) {
        modalContent.classList.replace('scale-100', 'scale-95');
      }
      setTimeout(() => {
        modalBookings.classList.add('hidden');
      }, 500);
    }

    // Expõe a função de cancelamento globalmente para escopo do botão
    window.cancelBooking = function(bookingId) {
      let bookings = JSON.parse(localStorage.getItem('krypton_bookings')) || [];
      bookings = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('krypton_bookings', JSON.stringify(bookings));
      showBookingsModal();
    };

    btnShowMyBookings.addEventListener('click', showBookingsModal);
    btnCloseBookings.addEventListener('click', hideBookingsModal);
    
    btnClearBookings.addEventListener('click', () => {
      if (confirm(t('modalBookings.confirmClear'))) {
        localStorage.removeItem('krypton_bookings');
        showBookingsModal();
      }
    });

    function setLanguage(lang) {
      if (!i18nTranslations[lang]) lang = 'es';
      currentLang = lang;

      document.documentElement.lang = t('htmlLang');

      if (cursorRing) {
        cursorRing.setAttribute('data-clean-label', t('cleanLabel'));
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = t(key);
        if (val !== undefined) el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        const val = t(key);
        if (val !== undefined) el.innerHTML = val;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const val = t(key);
        if (val !== undefined) el.setAttribute('placeholder', val);
      });

      document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        const val = t(key);
        if (val !== undefined) el.setAttribute('alt', val);
      });

      // Atualiza Manifesto e aba ativa
      buildManifesto();
      updateManifestoScrollColors();
      handleMobileFallbacks();
      const tabContent = document.getElementById('tab-content-text');
      if (tabContent) {
        tabContent.textContent = activeManifestoTab === 'artesanal'
          ? t('manifesto.tabTextArtesanal')
          : t('manifesto.tabTextPremium');
      }

      // Atualiza Dropdowns Customizados mantendo seleção se houver
      const servContainer = document.getElementById('custom-select-servico');
      if (servContainer && selServico) {
        const servText = servContainer.querySelector('.selected-text');
        if (servText) {
          servText.textContent = selServico.value ? getServiceName(selServico.value) : t('booking.selectServicePh');
        }
      }

      const profContainer = document.getElementById('custom-select-profissional');
      if (profContainer && selProfissional) {
        const profText = profContainer.querySelector('.selected-text');
        if (profText) {
          if (selProfissional.value) {
            profText.textContent = professionalsMap[selProfissional.value] || selProfissional.value;
          } else {
            profText.textContent = selServico && selServico.value ? t('booking.selectProPh') : t('booking.selectProFirstPh');
          }
        }
      }

      // Atualiza Calendário, Horários e Telemetria
      renderCalendar();
      renderHours();
      validateTelemetry();
      updateLangSwitcherUI(lang);
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
      });
    });

    // Iniciar Dropdowns e forçar idioma Espanhol ao carregar/recarregar
    initCustomDropdowns();
    setLanguage('es');

    // Efeito Gravidade / Tilt 3D nos Cards de Serviços
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const mouseX = e.clientX - rect.left - cardWidth / 2;
        const mouseY = e.clientY - rect.top - cardHeight / 2;
        const maxTilt = 12;
        const tiltX = -(mouseY / (cardHeight / 2)) * maxTilt;
        const tiltY = (mouseX / (cardWidth / 2)) * maxTilt;
        card.style.transform = `scale(1.04) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
      });
    });

    // Inicialização
    startFeedbackAutoplay();
    // Configura os hovers dos novos botões dinamicamente
    setupHovers();