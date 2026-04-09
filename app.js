// ==================== FULL DATA (46 companies) ====================
const D=[
{n:"PRONACA (Corporativo)",t:"Pecuario + Mascotas",sc:"Local (Ecuador)",mod:"B2B+B2C integrado vertical",str:"Awareness corporativo + distribución B2B. TQPets para B2C emocional. Foco reputación y confianza.",web:"Corporativa robusta pronaca.com + TQPets tqpets.com.ec",wr:"Corp: branding. TQPets: contenido, registro club",red:"@pronaca_ec 77K IG + @tqpets_by_pronaca 9.4K IG. LinkedIn activo. FB 200K+",as:"9+",con:"Institucional/RSE, Emocional mascotas, Educativo petlover, Campañas estacionales",bc:"Video emocional mascotas reales. Campañas participativas",fr:"Alta (4-5/sem)",pa:"Sí, FB/IG/Google",cta:"WhatsApp, formulario, distribuidores, Club TQPets",mat:"ALTO",md:"Ecosistema más maduro EC. Separación B2B/B2C, web con contenido, funnel con registro, pauta activa.",seg:"ambos",cat:["pecuario","mascotas"],wa:true,bio:false},
{n:"TQPets / Avant / ProCan / ProCat",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C mascotas (paraguas Pronaca)",str:"Marca paraguas 3 marcas Pronaca. Comunidad pet lover.",web:"Hub mascotas con Guía PetLover, catálogo, sostenibilidad",wr:"Contenido → Registro club → Distribuidores",red:"@tqpets_by_pronaca 9.4K IG unificada",as:"5",con:"Emocional, Educativo petlover, Producto, Tips",bc:"Video emocional + tips educativos",fr:"Media-Alta",pa:"Sí, integrada Pronaca",cta:"Registro club, distribuidores",mat:"MEDIO-ALTO",md:"Centralizado bien ejecutado. Sin e-commerce directo.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"ITALCOL",t:"Pecuario",sc:"Regional (Latam)",mod:"B2B puro multipaís",str:"Posicionamiento técnico B2B. Universidad Italcol. Portal clientes + pagos.",web:"Multipaís, catálogo por país/especie, portal clientes, Universidad",wr:"Catálogo técnico + Autoservicio + Formación",red:"Corp única. LinkedIn fuerte. IG/TT técnico",as:"7+",con:"Técnico pecuario, Educativo (Universidad), Sostenibilidad",bc:"Contenido técnico con datos de campo",fr:"Media (2-3/sem)",pa:"Mínima",cta:"Portal clientes, formulario, contacto directo",mat:"MEDIO-ALTO",md:"Sólido B2B. Web con autoservicio. Universidad diferenciador.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"ECUAQUÍMICA",t:"Pecuario + Mascotas",sc:"Local (Ecuador)",mod:"B2B+B2C diversificado",str:"Multidivisional. WhatsApp integrado pedidos.",web:"Corporativa por divisiones + WhatsApp directo",wr:"Catálogo + Canal pedidos WhatsApp",red:"Corp + EQPets separada. TT por división. LinkedIn",as:"7+",con:"Institucional, Técnico, Producto con precios",bc:"Producto con precio. Videos campo",fr:"Baja-Media",pa:"Mínima",cta:"WhatsApp Business directo",mat:"MEDIO",md:"WhatsApp integrado positivo. Fragmentación y EQPets sin masa crítica.",seg:"ambos",cat:["pecuario","mascotas"],wa:true,bio:false},
{n:"AGRIPAC",t:"Pecuario + Mascotas",sc:"Local (Ecuador)",mod:"B2B+B2C diversificado",str:"Multidivisional. 3 marcas mascotas segmentadas. Campañas promocionales.",web:"Corporativa completa por división. Blog",wr:"Catálogo + Landing campañas",red:"Corp + 3 cuentas mascotas separadas (baja audiencia)",as:"10+",con:"Comercial/campañas, Técnico agro, Producto mascotas",bc:"Campañas estacionales participativas",fr:"Media corp, Baja mascotas",pa:"Sí, estacionales",cta:"Web, distribuidores, agencias",mat:"MEDIO",md:"Infraestructura web buena. Fragmentación mascotas diluye. Digital táctico.",seg:"ambos",cat:["pecuario","mascotas"],wa:false,bio:false},
{n:"NUTRIL",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B puro",str:"Presencia básica. Relación comercial directa.",web:"Sin web propia",wr:"N/A",red:"Solo IG y FB esporádico",as:"2",con:"Producto básico",bc:"Fotos producto",fr:"Muy baja",pa:"No",cta:"Contacto directo",mat:"BAJO",md:"Sin estrategia, sin web, sin frecuencia.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"AVIPAZ",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B puro (acuícola)",str:"Presencia básica. Nicho acuacultura.",web:"Web básica catálogo",wr:"Catálogo simple",red:"Cuentas básicas sin estrategia",as:"4",con:"Producto, institucional",bc:"Fotos/videos producto",fr:"Baja",pa:"No",cta:"Web, teléfono",mat:"BAJO",md:"Presencia mínima, no estrategia.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"EXIBAL / ExiPets",t:"Pecuario + Mascotas",sc:"Local (Ecuador)",mod:"B2B pecuario + B2C mascotas",str:"Pecuario core + ExiPets/Croketoon mascotas en construcción.",web:"Web corp + micrositio Croketoon",wr:"Catálogo pecuario + Marca mascotas",red:"@exibal_ecuador 411 IG + @exi_pets baja audiencia",as:"8",con:"Producto, institucional, emocional mascotas básico",bc:"Videos mascotas (bajo engagement)",fr:"Baja",pa:"No",cta:"WhatsApp, web",mat:"BAJO-MEDIO",md:"Estructura existe sin masa crítica ni contenido.",seg:"ambos",cat:["pecuario","mascotas"],wa:true,bio:false},
{n:"PURINA Ecuador",t:"Mascotas",sc:"Global",mod:"B2C global multi-marca",str:"Ecosistema contenido robusto. Multi-marca.",web:"Plataforma completa purina.com.ec",wr:"Hub contenido → Registro → Retail",red:"@purinaecuador + cuentas por marca",as:"8+",con:"Educativo profundo, Emocional, Producto, Razas",bc:"Contenido educativo blog + video emocional",fr:"Alta (diaria)",pa:"Sí, performance + awareness",cta:"Registro, distribuidores, retail",mat:"ALTO",md:"Referente global. Contenido más profundo EC.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"ROYAL CANIN Ecuador",t:"Mascotas",sc:"Global",mod:"B2C+B2B (canal vet)",str:"Premium-científico. Canal vet B2B2C.",web:"Plataforma herramientas raza/necesidad",wr:"Consideración técnica + derivación canal vet",red:"Presencia moderada EC. FB principal",as:"3-4",con:"Técnico-científico, Por raza, Veterinario",bc:"Contenido por necesidad del animal",fr:"Media",pa:"Sí, conversión vet",cta:"Web, veterinarias, retail premium",mat:"ALTO",md:"Posicionamiento premium. B2B2C vía vets.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"PEDIGREE",t:"Mascotas",sc:"Global",mod:"B2C global masivo",str:"Awareness + emocional. Adopción. Sin activación EC.",web:"Web global, sin EC",wr:"Awareness",red:"Globales/US. Sin EC",as:"3-4",con:"Emocional, adopción",bc:"Campañas emocionales adopción",fr:"Nula local",pa:"Global",cta:"Retail",mat:"MEDIO",md:"Marca fuerte sin activación digital local.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"WHISKAS",t:"Mascotas (gatos)",sc:"Global",mod:"B2C global gatos",str:"Awareness gatos. Humor.",web:"Web global",wr:"Awareness",red:"Globales",as:"4",con:"Emocional, humor",bc:"Videos cortos gatos humor",fr:"Nula local",pa:"Global",cta:"Retail",mat:"MEDIO",md:"Marca conocida sin activación local.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"CAT CHOW (Purina)",t:"Mascotas (gatos)",sc:"Global",mod:"B2C gatos Purina",str:"Sub-marca gatos Purina. Cuenta EC.",web:"Subsitio purina.com.ec",wr:"Contenido gatos + producto",red:"@catchow_ec propia",as:"3",con:"Educativo gatos, producto",bc:"Tips gatuno, video emocional",fr:"Media",pa:"Sí vía Purina",cta:"Distribuidores",mat:"MEDIO-ALTO",md:"Respaldada por ecosistema Purina.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"WELLNESS (Agripac)",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C super-premium",str:"Super-premium dentro Agripac. Sin ecosistema propio.",web:"Ficha dentro web Agripac",wr:"Catálogo",red:"IG @wellness.superpremium. Baja audiencia",as:"3",con:"Emocional, educativo, producto",bc:"Fotos mascotas tips",fr:"Baja-Media",pa:"Parte Agripac",cta:"Distribuidores",mat:"MEDIO-BAJO",md:"Premium sin ecosistema digital propio.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"NUTRAPRO (Agripac)",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C premium",str:"Premium portafolio Agripac.",web:"Ficha Agripac",wr:"Catálogo",red:"IG @nutrapro. Baja",as:"3",con:"Producto, emocional",bc:"Fotos producto",fr:"Baja",pa:"Parte Agripac",cta:"Distribuidores",mat:"BAJO-MEDIO",md:"Dependiente de Agripac sin diferenciación.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"BUEN CAN (Agripac)",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C estándar",str:"Económica cobertura masiva.",web:"Ficha Agripac",wr:"Catálogo",red:"IG @buencan, FB. Básico",as:"3",con:"Producto, precio",bc:"Publicaciones producto",fr:"Baja",pa:"Parte Agripac",cta:"Retail",mat:"BAJO",md:"Económica sin inversión digital.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"CROKETOON / ExiPets",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C estándar",str:"Marca mascotas Exibal. Temprana.",web:"Micrositio croketoon.com",wr:"Catálogo básico",red:"@exi_pets. Muy baja",as:"5",con:"Producto, emocional básico",bc:"Fotos mascota",fr:"Muy baja",pa:"No",cta:"WhatsApp",mat:"BAJO",md:"Etapa inicial sin masa crítica.",seg:"mascotas",cat:["mascotas"],wa:true,bio:false},
{n:"NATURAL MEAT",t:"Mascotas",sc:"Local (Ecuador)",mod:"B2C nicho (natural)",str:"Alimentación natural/BARF.",web:"Sin web",wr:"N/A",red:"IG @naturalmeatoficial, FB",as:"2",con:"Natural, educativo BARF",bc:"Contenido natural",fr:"Baja-Media",pa:"No",cta:"WhatsApp, IG DM",mat:"BAJO-MEDIO",md:"Nicho sin infraestructura.",seg:"mascotas",cat:["mascotas"],wa:true,bio:false},
{n:"OWNAT Ecuador",t:"Mascotas",sc:"Internacional",mod:"B2C premium natural",str:"Premium natural europeo. Recién en EC.",web:"Web global ownat.com",wr:"Producto + natural",red:"IG @ownat.ec, TT recién creadas",as:"3",con:"Natural, ingredientes",bc:"Ingredientes, proceso",fr:"Baja EC",pa:"Mínima EC",cta:"Distribuidores EC",mat:"BAJO-MEDIO",md:"Recién entrando digital local.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"SOLLA (Colombia)",t:"Pecuario + Mascotas",sc:"Regional (Latam)",mod:"B2B+B2C con e-commerce",str:"Líder Colombia. E-commerce Plaza Campo. Portal clientes. Formaciones.",web:"Completa: catálogo, Plaza Campo, portal clientes",wr:"Catálogo B2B + E-commerce + Autoservicio",red:"@sollanutricion. LinkedIn fuerte",as:"8+",con:"Técnico pecuario, educativo, formaciones",bc:"Contenido técnico profundo",fr:"Media-Alta",pa:"Sí",cta:"Plaza Campo, pedidos web, portal",mat:"ALTO",md:"Referente regional B2B. E-commerce real.",seg:"ambos",cat:["pecuario","mascotas"],wa:false,bio:false},
{n:"GEPSA (México)",t:"Mascotas",sc:"Regional (Latam)",mod:"B2B maquilador",str:"Maquilador pet food. Digital B2B.",web:"Web enfocada socios",wr:"Leads B2B",red:"Solo LinkedIn",as:"2",con:"Institucional B2B",bc:"Corporativo",fr:"Baja",pa:"No",cta:"Formulario B2B",mat:"MEDIO",md:"Correcto para maquilador.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"ADM",t:"Pecuario",sc:"Global",mod:"B2B global",str:"Gigante global. Escaparate técnico.",web:"Web global masiva",wr:"Info técnica + credibilidad",red:"IG/FB/TT Latam. LinkedIn global fuerte",as:"6+",con:"Técnico, sostenibilidad, innovación",bc:"Innovación y sostenibilidad",fr:"Media",pa:"Mínima",cta:"Formularios corporativos",mat:"ALTO",md:"Digital alineado a B2B global.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"CARGILL",t:"Pecuario",sc:"Global",mod:"B2B global",str:"Gigante global. Plataforma corporativa.",web:"Web global",wr:"Info + credibilidad + ESG",red:"IG global, LinkedIn fuerte",as:"4+",con:"Institucional, sostenibilidad, técnico",bc:"ESG e innovación",fr:"Media",pa:"Mínima",cta:"Formularios, relación directa",mat:"ALTO",md:"Referente mundial comunicación B2B.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"VITAL CAN / Balanced",t:"Mascotas",sc:"Regional (Latam)",mod:"B2C multi-marca regional",str:"Multi-marca Latam. Balanced premium.",web:"Web por marcas",wr:"Catálogo + contenido",red:"IG @vitalcan.ar + TT Latam",as:"4+",con:"Emocional, educativo, producto",bc:"Video emocional. TikTok nativo",fr:"Media-Alta",pa:"Sí regional",cta:"Distribuidores",mat:"MEDIO-ALTO",md:"Multi-marca regional. TikTok activo.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
{n:"NUTRIQUE (Argentina)",t:"Mascotas",sc:"Regional (Latam)",mod:"B2C premium científico",str:"Premium argentino científico.",web:"Web completa",wr:"Contenido técnico + producto",red:"IG @nutriquepetfood",as:"3",con:"Técnico-educativo, científico",bc:"Contenido nutricional",fr:"Media",pa:"Limitada",cta:"Distribuidores, vet",mat:"MEDIO-ALTO",md:"Buen posicionamiento premium científico.",seg:"mascotas",cat:["mascotas"],wa:false,bio:false},
// BIOALIMENTAR
{n:"BIOALIMENTAR (Corporativo)",t:"Pecuario + Mascotas",sc:"Local (Ecuador)",mod:"B2B+B2C holding 100% ecuatoriano",str:"Web corporativa activa con blog técnico, CTAs de conversión vía WhatsApp bot automatizado conectado a CRM Bitrix24. Pauta Meta activa para leads. Nueva web en diseño: catálogo por especie, conectada a WPP y CRM.",web:"bioalimentar.com activa con blog + CTA Cotiza → WhatsApp bot + CRM Bitrix24. Nueva web en diseño: hub completo líneas de negocio y especies",wr:"Actual: blog + conversión WhatsApp bot → asesor. Futuro: hub catálogo + conversión integrada",red:"@bioalimentarec 2.6K IG. FB, TT, LinkedIn. Contenido institucional + técnico",as:"6+ (Web blog, IG, FB, TT, LinkedIn, WPP Business bot, CRM Bitrix24)",con:"Blog técnico, institucional, RSE, planta, noticias",bc:"Blog técnico, contenido planta e I+D",fr:"Media",pa:"Sí — pauta Meta activa: leads → WhatsApp → conversión",cta:"CTA Cotiza → WhatsApp bot → CRM Bitrix24 → asesor comercial. Funnel digital activo",mat:"MEDIO-ALTO",md:"Ecosistema con componentes funcionales: blog, WhatsApp bot + CRM Bitrix24 + pauta Meta = funnel B2B operativo. Nueva web elevará a ALTO. Gap audiencia redes persiste pero funnel conversión más sofisticado que mayoría local.",seg:"ambos",cat:["pecuario","mascotas"],wa:true,bio:true},
{n:"BIOBALANCEADOS",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B",str:"Línea pecuaria de Bioalimentar con ecosistema digital activo: blog técnico en web corporativa, frecuencia consistente en TikTok e IG, WhatsApp Business con bot automatizado conectado a CRM Bitrix24 que deriva al asesor comercial más cercano, pauta Meta activa para generación de leads → conversiones en WhatsApp → puntos de venta. Nueva web completa en diseño con catálogo por especie conectado a canal WPP.",web:"Blog técnico activo en bioalimentar.com + CTA 'Cotiza con nosotros' → WhatsApp con bot automatizado. Nueva web en diseño: catálogo por especie + conexión WPP + CRM Bitrix24",wr:"Contenido técnico (blog) + Conversión directa (WhatsApp bot → asesor comercial → punto de venta) + Lead gen vía pauta Meta",red:"IG @biobalanceados frecuencia consistente, TT @biobalanceados activo con contenido frecuente, FB activo. LinkedIn vía cuenta corporativa Bioalimentar",as:"4+ (Blog corp, IG, TT, FB, WhatsApp Business con bot, CRM Bitrix24)",con:"Blog técnico pecuario, contenido de campo, producto por especie, tips de manejo. TikTok con video técnico-educativo frecuente",bc:"TikTok con contenido técnico frecuente. Blog activo indexable.",fr:"Media-Alta (TikTok e IG consistentes)",pa:"Sí — pauta Meta activa con objetivo conversión: leads → WhatsApp → puntos de venta",cta:"CTA 'Cotiza con nosotros' → WhatsApp bot automatizado → derivación a asesor comercial más cercano. Funnel: pauta Meta → WPP → CRM Bitrix24 → conversión a punto de venta",mat:"MEDIO-ALTO",md:"Ecosistema B2B funcional: blog técnico + frecuencia redes + WhatsApp bot con CRM Bitrix24 + pauta Meta con objetivo conversión. Falta: web propia con catálogo por especie (en diseño), LinkedIn propio. Tiene el funnel digital más estructurado del segmento local medio.",seg:"pecuario",cat:["pecuario"],wa:true,bio:true},
{n:"CANI (Bioalimentar)",t:"Mascotas (perros)",sc:"Local (Ecuador)",mod:"B2C premium perros",str:"Premium 15 años. Web cani.bio con e-commerce (ventaja única). Relanzamiento 2025. Hub complementará.",web:"cani.bio: tienda online, blog, distribuidores, educadores",wr:"E-commerce + Contenido + B2B2C",red:"IG @cani.ec, FB, TT. Crecimiento post-relanzamiento",as:"4",con:"Emocional, producto, educativo, testimoniales",bc:"Video emocional perros. Testimoniales",fr:"Media",pa:"Creciente",cta:"E-commerce cani.bio, WhatsApp, distribuidores",mat:"MEDIO-ALTO",md:"Web con e-commerce (ventaja única). Hub sumará. Falta masa crítica redes.",seg:"mascotas",cat:["mascotas"],wa:true,bio:true},
{n:"NUTRITEC (Bioalimentar)",t:"Mascotas (gatos)",sc:"Local (Ecuador)",mod:"B2C gatos",str:"25 años gatos. Web nutritec.bio moderna. Hub complementará.",web:"nutritec.bio: por etapa, especializado, húmedos, arenas, tienda",wr:"Catálogo + contenido + tienda",red:"IG @nutritec_ec, FB, TT. Baja",as:"4",con:"Educativo gatos, producto, emocional",bc:"Tips gatos",fr:"Baja-Media",pa:"Mínima",cta:"Web, distribuidores",mat:"MEDIO",md:"Web moderna. Audiencia baja. Gatos subexplotada. Hub sumará.",seg:"mascotas",cat:["mascotas"],wa:false,bio:true},
{n:"GATUCO (Bioalimentar)",t:"Mascotas (gatos)",sc:"Local (Ecuador)",mod:"B2C estándar gatos",str:"Gatos económico. Rol confuso vs Nutritec. Hub dará visibilidad.",web:"Sin web propia → visible en Hub",wr:"N/A actual",red:"IG @gatuco_ec, FB, TT. Mínima",as:"3",con:"Producto, emocional básico",bc:"Fotos gatos",fr:"Muy baja",pa:"No",cta:"Redes, distribuidores",mat:"BAJO",md:"Sin web, audiencia mínima. Consolidar bajo Nutritec o paraguas.",seg:"mascotas",cat:["mascotas"],wa:false,bio:true},
{n:"MAMBO (Bioalimentar)",t:"Mascotas (perros)",sc:"Local (Ecuador)",mod:"B2C estándar perros",str:"Perros económico. Rol confuso vs Cani. Hub dará visibilidad.",web:"Sin web propia → visible en Hub",wr:"N/A actual",red:"IG @mambodogec, FB, TT. Mínima",as:"3",con:"Producto, emocional básico",bc:"Fotos perros",fr:"Muy baja",pa:"No",cta:"Redes, distribuidores",mat:"BAJO",md:"Sin web, audiencia mínima. Consolidar bajo Cani o paraguas.",seg:"mascotas",cat:["mascotas"],wa:false,bio:true},
{n:"BIOHUEVOS (Bioalimentar)",t:"Nutrición Humana",sc:"Local (Ecuador)",mod:"B2C huevos",str:"Huevos awareness. Hub dará visibilidad mínima.",web:"Sin web → visible en Hub",wr:"N/A",red:"IG @biohuevos_ec, FB",as:"2",con:"Producto, recetas",bc:"Recetas",fr:"Baja",pa:"No",cta:"Retail",mat:"BAJO",md:"Commodity. Digital mínimo comprensible.",seg:"otro",cat:["otro"],wa:false,bio:true},
// NEW GROUP INTEGRATED
{n:"ALIFORTE (Aviforte)",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B distribuidores. 35+ años",str:"Marca empleadora LinkedIn + distribuidores. 'Nutrición de precisión'. Submarcas por especie.",web:"aliforte.com.ec: submarcas, fichas técnicas, tablas consumo, reseñas Google",wr:"Catálogo técnico + Reseñas + Distribuidores",red:"FB 3,500+, IG @aliforte_balanceados, LinkedIn activo (marca empleadora)",as:"4",con:"Fichas técnicas con tablas, LinkedIn RRHH, FB producto",bc:"LinkedIn marca empleadora",fr:"Media",pa:"No confirmada",cta:"Web → formulario distribuidores",mat:"MEDIO-ALTO",md:"Web estructurada, submarcas, reseñas, LinkedIn activo. Falta contenido educativo y video.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"MOLINOS CHAMPION / WAYNE",t:"Pecuario",sc:"Regional (Latam)",mod:"B2B multinacional (Seaboard). Casa de marcas",str:"Arquitectura casa de marcas. Blog técnico. Certificaciones. Respaldo Seaboard.",web:"molinoschampion.com: marcas, blog técnico, certificados HACCP/GAP",wr:"Contenido educativo → Contacto distribuidor",red:"IG @molinoschampion + @wayne.ec doble. FB. LinkedIn técnico",as:"6+",con:"Blog técnico educativo, fichas, cultura/RSE, certificaciones",bc:"Blog técnico actualizado (2026)",fr:"Alta",pa:"Probable diferenciada",cta:"Web → blog → contacto distribuidor",mat:"MEDIO",md:"Desarrollo medio. Tiene blog técnico, casa de marcas y certificaciones, pero aún no alcanza nivel alto sostenido en ejecución digital.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"TROUW NUTRITION LATAM",t:"Pecuario (insumos)",sc:"Global (Nutreco)",mod:"B2B2B proveedor insumos",str:"Thought leadership científico. Proveedor para plantas de balanceado. NutriOpt.",web:"trouwnutritionlatam.com: programas, investigación, soluciones",wr:"Educación técnica → Distribuidores regionales",red:"FB LATAM. LinkedIn alto nivel. Sin IG/TT propios",as:"3+",con:"Artículos científicos, programas, publicaciones académicas",bc:"Contenido científico LinkedIn",fr:"Media",pa:"Probable LinkedIn Ads",cta:"Formulario representante regional",mat:"ALTO",md:"Estándar multinacional. Nota: no compite en balanceado terminado.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"NATURAL FEED (Italimentos)",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B+B2C mixto. Grupo Italimentos",str:"Ecosistema completo: web+blog+4 canales+TikTok+asesoría personalizada.",web:"naturalfeed.com.ec: catálogo, asesoría personalizada (CTA), blog, compliance",wr:"Blog SEO + Asesoría lead gen + Canales múltiples",red:"FB, IG, TT, LinkedIn — 4 canales activos",as:"5",con:"Blog técnico, fichas, commodities, TikTok educativo",bc:"Blog técnico + TikTok",fr:"Media-Alta",pa:"Probable (estructura con tracking)",cta:"Múltiples CTAs: Asesoría, Contáctanos, llamada",mat:"MEDIO",md:"Desarrollo medio. Tiene buen mix de blog, TikTok y asesoría, pero su ejecución aún la ubica en nivel medio dentro del mapa competitivo.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"AGROTÉCNICA / POTENZA",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B/B2C mixto con e-commerce",str:"Única con e-commerce activo en pecuario. 30+ años Riobamba.",web:"potenzabalanceados.com: tienda WooCommerce, catálogo, distribuidores",wr:"E-commerce + Distribuidores + Humanización",red:"FB @agrotecnicapotenza. Sin IG/LinkedIn/TT",as:"2",con:"Fichas técnicas, programas nutricionales, equipo visible",bc:"Tienda online",fr:"Baja",pa:"No confirmada",cta:"Tienda + formulario + WhatsApp",mat:"MEDIO-ALTO",md:"E-commerce diferenciador clave. Falta IG/TikTok.",seg:"pecuario",cat:["pecuario"],wa:true,bio:false},
{n:"NUTROS",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B/B2C mixto, 3 líneas",str:"Web UX excelente. Tienda + blog + 3 líneas (Balanceado + Proteína Animal + Materias Primas).",web:"nutros.ec: tienda WooCommerce, blog, diferenciación líneas",wr:"E-commerce + Blog + Líneas diferenciadas",red:"FB @nutros.nutros, IG @nutros.ec",as:"3",con:"Catálogo, líneas servicio, blog",bc:"Web con buen diseño y UX",fr:"Media",pa:"No confirmada",cta:"Tienda + formulario",mat:"MEDIO-ALTO",md:"Web moderna con e-commerce y diferenciación. Falta TikTok, LinkedIn.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"BALANCEADOS NUTRITIVOS",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B, 40+ años Riobamba",str:"Multicanal con TikTok. Productores jóvenes Sierra centro.",web:"balanceadosnutritivos.com.ec activa",wr:"Catálogo + Testimonios + Distribuidores",red:"FB, IG, TT, LinkedIn — multicanal con TikTok",as:"5",con:"Producto, ofertas, TikTok granja",bc:"TikTok (diferenciador generacional)",fr:"Media",pa:"Probable local",cta:"Contacto directo",mat:"MEDIO",md:"Multicanal con TikTok positivo. Falta web robusta y contenido técnico.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"BALGRAN",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B familiar, 30+ años Cuenca",str:"Web calidad superior. Historia, video corp, LinkedIn activo. Nichos: gallos pelea, codornices.",web:"balgran.com: historia, valores, blog, video YouTube, formulario",wr:"Narrativa marca + Blog SEO + Video",red:"FB @balanceadoselgranjero, LinkedIn activo",as:"3",con:"Historia, valores, portafolio, video corp, blog",bc:"Video corporativo + Blog + LinkedIn",fr:"Media",pa:"Probable local",cta:"Formulario, WhatsApp",mat:"MEDIO-ALTO",md:"Web bien construida. LinkedIn inusual y positivo para familiar.",seg:"pecuario",cat:["pecuario"],wa:true,bio:false},
{n:"IMPROSA",t:"Pecuario",sc:"Local (Ecuador)",mod:"B2B especializado Guayaquil",str:"Web técnica sólida PERO cero redes sociales. Camarón (Inmupro 12+ SKUs).",web:"industrialprocesadorasantay.com: catálogo, blog, cotización, PDF crédito",wr:"Catálogo técnico + Cotización + Crédito",red:"SIN redes sociales identificadas",as:"1",con:"Fichas técnicas, blog, planta",bc:"N/A sin redes",fr:"Nula redes",pa:"No",cta:"Cotización + PDF crédito",mat:"BAJO-MEDIO",md:"Web técnica con herramientas conversión. Ausencia total redes = debilidad.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"NUTRIUP",t:"Pecuario",sc:"Local (Ecuador)",mod:"Pequeña-mediana Tumbaco",str:"Social-first sin web. IG+FB+TikTok.",web:"Sin web",wr:"N/A",red:"IG, FB, TT @nutriup.ec. Sin web",as:"3",con:"Producto, tips crianza",bc:"TikTok productores jóvenes",fr:"Baja-Media",pa:"Probable puntual",cta:"DM, WhatsApp",mat:"BAJO",md:"Multicanal social sin web. Micro-empresa digital.",seg:"pecuario",cat:["pecuario"],wa:true,bio:false},
{n:"BALPROEC",t:"Pecuario",sc:"Local (Ecuador)",mod:"Pequeña, bienestar animal",str:"FB canal principal. Videos educativos. Testimonios técnicos.",web:"proteinadelecuador.com: promociones, testimonios, distribuidores",wr:"Testimonios + Distribuidores",red:"FB @Balproec. Sin IG/TT/LinkedIn",as:"2",con:"Videos FB, testimonios, promociones",bc:"Videos educativos FB (equinos)",fr:"Baja",pa:"No",cta:"Formulario, contacto directo",mat:"BAJO",md:"Web con testimonios. Ecosistema incompleto.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"EL TROJE",t:"Pecuario",sc:"Local (Ecuador)",mod:"Pequeña-mediana",str:"100% social-first sin web.",web:"Sin web",wr:"N/A",red:"IG @eltroje.ec, FB @eltrojeEc",as:"2",con:"Producto, contacto",bc:"N/A",fr:"Baja",pa:"No",cta:"DM, WhatsApp",mat:"BAJO",md:"Presencia mínima sin infraestructura.",seg:"pecuario",cat:["pecuario"],wa:true,bio:false},
{n:"AVESCA / NUTRAVAN",t:"Pecuario (INACTIVA)",sc:"Local (Ecuador)",mod:"Absorbida por Pronaca (2021)",str:"INACTIVA. Activos absorbidos por Pronaca.",web:"Sin web activa",wr:"N/A",red:"FB Nutravan inactiva desde 2020",as:"0",con:"N/A",bc:"N/A",fr:"Inactiva",pa:"N/A",cta:"N/A",mat:"N/A",md:"Absorbida. Refuerza concentración en Pronaca.",seg:"pecuario",cat:["pecuario"],wa:false,bio:false},
{n:"BIOMAX (Chile)",t:"Insumos biotecnológicos",sc:"Internacional (Chile)",mod:"Proveedor insumos (no balanceado)",str:"Portafolio B2B Chile. Sin estrategia digital.",web:"biomax.cl: categorías producto",wr:"Catálogo",red:"IG @biomaxcl, FB",as:"3",con:"Categorías producto",bc:"N/A",fr:"Baja",pa:"No",cta:"Formulario",mat:"BAJO",md:"No compite directamente. Referencia de insumos.",seg:"otro",cat:["otro"],wa:false,bio:false}
];

// ==================== HELPERS ====================
function matBadge(m){const u=(m||'').toUpperCase();if(u==='N/A')return'<span class="badge" style="background:#f0f0f0;color:#666">N/A</span>';if(u.includes('MUY ALTO')||(!u.includes('MEDIO')&&u.startsWith('ALTO')))return'<span class="badge b-alto">ALTO</span>';if(u.includes('MEDIO-ALTO'))return'<span class="badge b-malto">MEDIO-ALTO</span>';if(u.includes('MEDIO-BAJO')||u.includes('BAJO-MEDIO')||u.includes('BÁSICO-MEDIO'))return'<span class="badge b-mbajo">MEDIO-BAJO</span>';if(u.startsWith('MEDIO')||u.includes('MEDIO'))return'<span class="badge b-medio">MEDIO</span>';return'<span class="badge b-bajo">BAJO</span>'}
function typBadge(t){if(t.includes('Pecuario')&&(t.includes('Mascotas')||t.includes('mascotas')))return'<span class="badge b-ambos">Ambos</span>';if(t.includes('Pecuario')||t.includes('pecuario'))return'<span class="badge b-pec">Pecuario</span>';if(t.includes('Mascotas')||t.includes('mascotas')||t.includes('gatos'))return'<span class="badge b-masc">Mascotas</span>';return'<span class="badge" style="background:#f0f0f0;color:#666">Otro</span>'}
function matLevel(m){const u=(m||'').toUpperCase();if(u==='N/A')return 0;if(u.includes('MUY ALTO')||(!u.includes('MEDIO')&&u.startsWith('ALTO')))return 5;if(u.includes('MEDIO-ALTO'))return 4;if(u.includes('MEDIO-BAJO')||u.includes('BAJO-MEDIO')||u.includes('BÁSICO-MEDIO'))return 2;if(u.startsWith('MEDIO')||u.includes('MEDIO'))return 3;return 1}

// ==================== NAV ====================
function showSection(id){document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));document.getElementById('sec-'+id).classList.add('active');event.target.classList.add('active');window.scrollTo({top:140,behavior:'smooth'})}

// ==================== TABLE ====================
function renderTable(data){const tb=document.getElementById('tableBody');tb.innerHTML=data.map(d=>{let rc=d.seg==='pecuario'?'pec-r':d.seg==='ambos'?'both-r':'masc-r';return`<tr><td class="cn">${d.n}${d.bio?' <span style="color:var(--red);font-size:9px">●BIO</span>':''}</td><td>${typBadge(d.t)}</td><td style="font-size:10px">${d.sc}</td><td class="td-d">${d.mod}</td><td class="td-d">${d.str}</td><td class="td-d">${d.web}</td><td class="td-d">${d.wr}</td><td class="td-d">${d.red}</td><td style="text-align:center">${d.as}</td><td class="td-d">${d.con}</td><td class="td-d">${d.bc}</td><td style="font-size:10px">${d.fr}</td><td class="td-d">${d.pa}</td><td class="td-d">${d.cta}</td><td>${matBadge(d.mat)}<br><span class="td-d">${d.md}</span></td></tr>`}).join('');document.getElementById('tableCount').textContent=data.length+' empresas'}
function filterTable(){const s=document.getElementById('tSearch').value.toLowerCase(),sg=document.getElementById('fSeg').value,mt=document.getElementById('fMat').value,sc=document.getElementById('fScope').value;let f=D.filter(d=>{if(s&&!d.n.toLowerCase().includes(s))return false;if(sg==='Pecuario'&&!d.cat.includes('pecuario'))return false;if(sg==='Mascotas'&&!d.cat.includes('mascotas'))return false;if(sg==='Ambos'&&d.seg!=='ambos')return false;if(mt){const u=d.mat.toUpperCase();if(mt==='ALTO'&&matLevel(d.mat)<5)return false;if(mt==='MEDIO-ALTO'&&matLevel(d.mat)!==4)return false;if(mt==='MEDIO'&&matLevel(d.mat)!==3)return false;if(mt==='BAJO'&&matLevel(d.mat)>2)return false}if(sc&&!d.sc.includes(sc))return false;return true});renderTable(f)}

// ==================== CHARTS ====================
function barChart(id,data){const mx=Math.max(...data.map(d=>d.v));document.getElementById(id).innerHTML=data.map(d=>`<div class="bar-r"><div class="bar-l">${d.l}</div><div class="bar-t"><div class="bar-f ${d.c}" style="width:${d.v/mx*100}%"><span>${d.v}</span></div></div></div>`).join('')}

function initCharts(){
const active=D.filter(d=>d.mat!=='N/A');
const mc={ALTO:0,MA:0,MEDIO:0,MB:0,BAJO:0};
active.forEach(d=>{const l=matLevel(d.mat);if(l>=5)mc.ALTO++;else if(l===4)mc.MA++;else if(l===3)mc.MEDIO++;else if(l===2)mc.MB++;else mc.BAJO++});
barChart('ch1',[{l:'Alto',v:mc.ALTO,c:'alto'},{l:'Medio-Alto',v:mc.MA,c:'malto'},{l:'Medio',v:mc.MEDIO,c:'medio'},{l:'Medio-Bajo',v:mc.MB,c:'bajo'},{l:'Bajo',v:mc.BAJO,c:'bajo'}]);

const modC={};active.forEach(d=>{const k=d.mod.includes('B2B')&&d.mod.includes('B2C')?'Híbrido':d.mod.includes('B2C')?'B2C':'B2B';modC[k]=(modC[k]||0)+1});
barChart('ch2',Object.entries(modC).map(([l,v])=>({l,v,c:l==='B2B'?'malto':l==='B2C'?'medio':'alto'})));

const pecD=D.filter(d=>d.cat.includes('pecuario')&&d.mat!=='N/A');
barChart('ch3',pecD.slice(0,10).map(d=>({l:d.n.split('(')[0].split('/')[0].trim().substring(0,16),v:matLevel(d.mat)*20,c:matLevel(d.mat)>=5?'alto':matLevel(d.mat)>=4?'malto':matLevel(d.mat)>=3?'medio':'bajo'})));

const mascD=D.filter(d=>d.cat.includes('mascotas'));
barChart('ch4',mascD.slice(0,10).map(d=>({l:d.n.split('(')[0].split('/')[0].trim().substring(0,16),v:matLevel(d.mat)*20,c:matLevel(d.mat)>=5?'alto':matLevel(d.mat)>=4?'malto':matLevel(d.mat)>=3?'medio':'bajo'})));
}

// ==================== MAP ====================
function initMap(){
const wrap=document.getElementById('mapWrap');
const fullscreenBtn=document.getElementById('mapFullscreenBtn');
const active=D.filter(d=>d.mat!=='N/A'&&d.n!=='BIOMAX (Chile)');
const highlightedBrands=new Set(['BIOALIMENTAR (Corporativo)','BIOBALANCEADOS','CANI (Bioalimentar)','NUTRITEC (Bioalimentar)','GATUCO (Bioalimentar)','MAMBO (Bioalimentar)']);
const cx=50,cy=50;
let mapFilter='all';

function isFullscreen(){
return document.fullscreenElement===wrap||document.webkitFullscreenElement===wrap}

function updateFullscreenButton(){
if(!fullscreenBtn)return;
fullscreenBtn.textContent=isFullscreen()?'Salir pantalla completa':'Pantalla completa';
fullscreenBtn.setAttribute('aria-pressed',isFullscreen()?'true':'false')}

function enterFullscreen(){
const request=wrap.requestFullscreen||wrap.webkitRequestFullscreen;
if(request)request.call(wrap)}

function leaveFullscreen(){
const exit=document.exitFullscreen||document.webkitExitFullscreen;
if(exit)exit.call(document)}

function renderAttentionStars(){
document.querySelectorAll('.map-attention-star').forEach(star=>star.remove());
const totalStars=27200;
const seeded=(seed,shift)=>{const raw=Math.sin(seed*12.9898+shift*78.233)*43758.5453;return raw-Math.floor(raw)};
const uniformRatio=.45;
const uniformCount=Math.floor(totalStars*uniformRatio);
const gaussianCount=totalStars-uniformCount;
const gridSize=Math.ceil(Math.sqrt(uniformCount));
const cellSize=100/gridSize;

function placeStar(x,y,seedBase){
const star=document.createElement('div');
star.className='map-attention-star';
star.textContent='★';
star.style.left=Math.max(0,Math.min(100,x))+'%';
star.style.top=Math.max(0,Math.min(100,y))+'%';
star.style.fontSize=(9+Math.round(seeded(seedBase,6)*2))+'px';
star.style.opacity=(.62+seeded(seedBase,7)*.18).toFixed(2);
star.style.transform=`translate(-50%,-50%) rotate(${Math.round(seeded(seedBase,8)*40-20)}deg)`;
wrap.appendChild(star)}

for(let i=0;i<uniformCount;i++){
const col=i%gridSize;
const row=Math.floor(i/gridSize);
const jitterX=seeded(i+1,1)*cellSize;
const jitterY=seeded(i+1,2)*cellSize;
placeStar(col*cellSize+jitterX,row*cellSize+jitterY,i+1)}

for(let i=0;i<gaussianCount;i++){
const seedBase=uniformCount+i+1;
const u1=Math.max(seeded(seedBase,3),1e-6);
const u2=seeded(seedBase,4);
const r=Math.sqrt(-2*Math.log(u1));
const theta=2*Math.PI*u2;
const sigma=18;
const x=50+r*Math.cos(theta)*sigma;
const y=50+r*Math.sin(theta)*sigma;
placeStar(x,y,seedBase)}
}

function updateMapLegend(filter){
const attentionRows=document.querySelectorAll('.map-legend-attention');
attentionRows.forEach(row=>{row.style.display=filter==='actualidad'?'flex':'none'})}

function renderMap(filter){
document.querySelectorAll('.map-attention-star').forEach(star=>star.remove());
document.querySelectorAll('.map-node').forEach(n=>n.remove());
updateMapLegend(filter);
let items=filter==='actualidad'?active.filter(d=>d.cat.includes('mascotas')):filter==='all'?active:active.filter(d=>d.cat.includes(filter));
if(filter==='mascotas')items=items.filter(d=>d.n!=='BIOALIMENTAR (Corporativo)');
const seeded=(seed,shift)=>{const raw=Math.sin(seed*12.9898+shift*78.233)*43758.5453;return raw-Math.floor(raw)};
const nutritecSourceName='NUTRITEC (Bioalimentar)';
const nutritecCanonicalName='Nutritec';
const hashName=name=>name.split('').reduce((acc,char,index)=>acc+char.charCodeAt(0)*(index+1),0);
const polarAngle=point=>Math.atan2(point.y-cy,point.x-cx);
const midpointAngle=(a,b)=>{let diff=b-a;while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;return a+diff/2};
const levelBands={5:[12,16],4:[21,26],3:[31,36],2:[42,47],1:[52,57]};
const levelPhases={5:-1.52,4:-.58,3:.44,2:1.58,1:2.48};
const groupedItems={5:[],4:[],3:[],2:[],1:[]};
items.forEach(d=>{const level=Math.max(1,matLevel(d.mat));groupedItems[level].push(d)});
Object.values(groupedItems).forEach(group=>group.sort((a,b)=>{
const seedDiff=seeded(hashName(a.n),9)-seeded(hashName(b.n),9);
return Math.abs(seedDiff)>1e-9?seedDiff:a.n.localeCompare(b.n)}));
const positionedItems=[];
Object.entries(groupedItems).sort((a,b)=>Number(b[0])-Number(a[0])).forEach(([levelKey,group])=>{
const level=Number(levelKey);
if(!group.length)return;
const [inner,outer]=levelBands[level];
const step=(Math.PI*2)/group.length;
group.forEach((d,i)=>{
const seedBase=(level*100)+i+1;
const radius=d.n==='SOLLA (Colombia)'&&level===5?inner+.4:inner+seeded(seedBase,1)*(outer-inner);
const angle=levelPhases[level]+i*step+((seeded(seedBase,2)-.5)*Math.min(.34,step*.35));
const x=cx+Math.cos(angle)*radius;
const y=cy+Math.sin(angle)*radius;
positionedItems.push({d,x,y,level})})});
let renderItems=positionedItems;
const vitalcanPoint=positionedItems.find(item=>item.d.n==='VITAL CAN / Balanced');
const nutriquePoint=positionedItems.find(item=>item.d.n==='NUTRIQUE (Argentina)');
if(vitalcanPoint&&nutriquePoint){
const combinedLevel=Math.max(vitalcanPoint.level,nutriquePoint.level);
const combinedAngle=midpointAngle(polarAngle(vitalcanPoint),polarAngle(nutriquePoint));
const [combinedInner,combinedOuter]=levelBands[combinedLevel];
const combinedRadius=combinedInner+((combinedOuter-combinedInner)*.72);
const midpointX=cx+Math.cos(combinedAngle)*combinedRadius;
const midpointY=cy+Math.sin(combinedAngle)*combinedRadius;
renderItems=renderItems.filter(item=>item.d.n!=='VITAL CAN / Balanced'&&item.d.n!=='NUTRIQUE (Argentina)');
renderItems.push({d:{...vitalcanPoint.d,n:'Vitalcan/Nutrique',mat:combinedLevel>=5?'ALTO':combinedLevel>=4?'MEDIO-ALTO':combinedLevel>=3?'MEDIO':'BAJO'},x:midpointX,y:midpointY,level:combinedLevel})}
if(filter==='mascotas'){
const pronacaPoint=positionedItems.find(item=>item.d.n==='PRONACA (Corporativo)');
const tqpetsPoint=positionedItems.find(item=>item.d.n==='TQPets / Avant / ProCan / ProCat');
if(pronacaPoint&&tqpetsPoint){
const midpointX=(pronacaPoint.x+tqpetsPoint.x)/2;
const midpointY=(pronacaPoint.y+tqpetsPoint.y)/2;
const midpointAngle=Math.atan2(midpointY-cy,midpointX-cx);
const [midInner,midOuter]=levelBands[tqpetsPoint.level];
const midpointRadius=(midInner+midOuter)/2;
const adjustedX=cx+Math.cos(midpointAngle)*midpointRadius;
const adjustedY=cy+Math.sin(midpointAngle)*midpointRadius;
renderItems=renderItems.filter(item=>item.d.n!=='PRONACA (Corporativo)'&&item.d.n!=='TQPets / Avant / ProCan / ProCat');
renderItems.push({d:{...tqpetsPoint.d,n:'TQPets'},x:adjustedX,y:adjustedY,level:tqpetsPoint.level})}
const clamp=(value,min,max)=>Math.max(min,Math.min(value,max));
const setPolar=(item,angle,radius)=>({...item,x:cx+Math.cos(angle)*radius,y:cy+Math.sin(angle)*radius});
const caniIndex=renderItems.findIndex(item=>item.d.n==='CANI (Bioalimentar)');
let nutritecIndex=renderItems.findIndex(item=>item.d.n===nutritecSourceName||item.d.n===nutritecCanonicalName);
const gatucoIndex=renderItems.findIndex(item=>item.d.n==='GATUCO (Bioalimentar)');
const mamboIndex=renderItems.findIndex(item=>item.d.n==='MAMBO (Bioalimentar)');
if(caniIndex!==-1){
const caniItem=renderItems[caniIndex];
const caniAngle=Math.atan2(caniItem.y-cy,caniItem.x-cx);
const caniRadius=(levelBands[4][0]+levelBands[4][1])/2;
const nutritecRadius=Math.max(caniRadius+8,(levelBands[3][0]+levelBands[3][1])/2);
const nutritecXOffset=3;
const nutritecYOffset=-2;
renderItems[caniIndex]=setPolar(caniItem,caniAngle,caniRadius);
if(nutritecIndex===-1){
const nutritecData=items.find(d=>d.n===nutritecSourceName||d.n===nutritecCanonicalName)||D.find(d=>d.n===nutritecSourceName||d.n===nutritecCanonicalName);
console.log('Nutritec presente:',nutritecData||null);
if(nutritecData){
renderItems.push({d:{...nutritecData,n:nutritecCanonicalName},x:cx+Math.cos(caniAngle+.28)*nutritecRadius+nutritecXOffset,y:cy+Math.sin(caniAngle+.28)*nutritecRadius+nutritecYOffset,level:Math.max(1,matLevel(nutritecData.mat))});
nutritecIndex=renderItems.length-1}}
else console.log('Nutritec presente:',renderItems[nutritecIndex]?.d||null);
if(nutritecIndex!==-1){
const nutritecPosition=setPolar(renderItems[nutritecIndex],caniAngle+.28,nutritecRadius);
renderItems[nutritecIndex]={...nutritecPosition,x:nutritecPosition.x+nutritecXOffset,y:nutritecPosition.y+nutritecYOffset};
if(mamboIndex!==-1)renderItems[mamboIndex]=setPolar(renderItems[mamboIndex],caniAngle-.28,(levelBands[1][0]+levelBands[1][1])/2-1);
if(gatucoIndex!==-1)renderItems[gatucoIndex]=setPolar(renderItems[gatucoIndex],caniAngle+.5,(levelBands[1][0]+levelBands[1][1])/2)}}
renderItems=renderItems.map(item=>({...item,x:clamp(item.x,8,92),y:clamp(item.y,10,90)}))}
if(filter==='mascotas'){
console.log('RENDER ITEMS:',renderItems.map(item=>item.d.n));
console.log('NUTRITEC EN RENDER:',renderItems.find(item=>item.d.n===nutritecCanonicalName||item.d.n===nutritecSourceName)||null);
console.log('SE ESTÁ DIBUJANDO:',renderItems.length)}
renderItems.forEach(({d,x,y,level})=>{
const node=document.createElement('div');
node.className='map-node';
node.dataset.name=d.n;
node.style.left=x+'%';node.style.top=y+'%';
const isNutritecMascotas=filter==='mascotas'&&(d.n===nutritecSourceName||d.n===nutritecCanonicalName);
if(isNutritecMascotas)node.dataset.canonicalName=nutritecCanonicalName;
const dotCls=isNutritecMascotas?'bio-white':highlightedBrands.has(d.n)?'bio-white':d.bio?'bio':level>=5?'alto':level>=4?'malto':level>=3?'medio':'bajo';
if(isNutritecMascotas){node.style.zIndex='14';node.style.opacity='1';node.style.display='block'}
const mapLabel=d.n==='Vitalcan/Nutrique'?'Vitalcan/Nutrique':isNutritecMascotas?nutritecCanonicalName:d.n.split('(')[0].split('/')[0].trim();
node.innerHTML=`<div class="map-name">${mapLabel}</div><div class="map-dot ${dotCls}"></div><div class="map-tooltip"><div class="map-tt-name">${d.n}</div><div class="map-tt-row"><span class="map-tt-l">Tipo</span><span class="map-tt-v">${d.t}</span></div><div class="map-tt-row"><span class="map-tt-l">Modelo</span><span class="map-tt-v">${d.mod.substring(0,40)}</span></div><div class="map-tt-row"><span class="map-tt-l">Madurez</span><span class="map-tt-v">${d.mat}</span></div><div class="map-tt-row"><span class="map-tt-l">Alcance</span><span class="map-tt-v">${d.sc}</span></div></div>`;
wrap.appendChild(node)});
if(filter==='mascotas'){
const nutritecNode=wrap.querySelector(`.map-node[data-name="${nutritecSourceName}"], .map-node[data-name="${nutritecCanonicalName}"], .map-node[data-canonical-name="${nutritecCanonicalName}"]`);
console.log('NUTRITEC EN DOM:',!!nutritecNode);
if(!nutritecNode){
const caniItem=renderItems.find(item=>item.d.n==='CANI (Bioalimentar)');
const nutritecData=items.find(d=>d.n===nutritecSourceName||d.n===nutritecCanonicalName)||D.find(d=>d.n===nutritecSourceName||d.n===nutritecCanonicalName);
if(caniItem&&nutritecData){
const caniAngle=Math.atan2(caniItem.y-cy,caniItem.x-cx);
const fallbackRadius=Math.max(Math.hypot(caniItem.x-cx,caniItem.y-cy)+10,(levelBands[3][0]+levelBands[3][1])/2);
const fallbackX=clamp(cx+Math.cos(caniAngle+.28)*fallbackRadius+3,8,92);
const fallbackY=clamp(cy+Math.sin(caniAngle+.28)*fallbackRadius-2,10,90);
const fallbackNode=document.createElement('div');
fallbackNode.className='map-node';
fallbackNode.dataset.name=nutritecCanonicalName;
fallbackNode.dataset.canonicalName=nutritecCanonicalName;
fallbackNode.style.left=fallbackX+'%';
fallbackNode.style.top=fallbackY+'%';
fallbackNode.style.zIndex='16';
fallbackNode.style.opacity='1';
fallbackNode.style.display='block';
fallbackNode.innerHTML=`<div class="map-name">${nutritecCanonicalName}</div><div class="map-dot bio-white"></div><div class="map-tooltip"><div class="map-tt-name">${nutritecCanonicalName}</div><div class="map-tt-row"><span class="map-tt-l">Tipo</span><span class="map-tt-v">${nutritecData.t}</span></div><div class="map-tt-row"><span class="map-tt-l">Modelo</span><span class="map-tt-v">${nutritecData.mod.substring(0,40)}</span></div><div class="map-tt-row"><span class="map-tt-l">Madurez</span><span class="map-tt-v">${nutritecData.mat}</span></div><div class="map-tt-row"><span class="map-tt-l">Alcance</span><span class="map-tt-v">${nutritecData.sc}</span></div></div>`;
wrap.appendChild(fallbackNode);
console.log('NUTRITEC FORZADO EN DOM:',{x:fallbackX,y:fallbackY})}}}
if(filter==='actualidad')renderAttentionStars();
}
renderMap('all');

document.querySelectorAll('.map-fbtn[data-filter]').forEach(b=>{
b.addEventListener('click',()=>{
document.querySelectorAll('.map-fbtn').forEach(x=>x.classList.remove('active'));
b.classList.add('active');
mapFilter=b.dataset.filter;
renderMap(mapFilter)})});

if(fullscreenBtn){
fullscreenBtn.addEventListener('click',()=>{if(isFullscreen())leaveFullscreen();else enterFullscreen()});
document.addEventListener('fullscreenchange',updateFullscreenButton);
document.addEventListener('webkitfullscreenchange',updateFullscreenButton);
updateFullscreenButton()}
}

// ==================== COMPARATOR ====================
function initComp(){const o=D.filter(d=>d.mat!=='N/A').map((d,i)=>`<option value="${i}">${d.n}</option>`).join('');document.getElementById('cmpA').innerHTML=o;document.getElementById('cmpB').innerHTML=o;document.getElementById('cmpB').selectedIndex=1}
function doCompare(){const active=D.filter(d=>d.mat!=='N/A');const a=active[document.getElementById('cmpA').value];const b=active[document.getElementById('cmpB').value];const fs=[{k:'t',l:'Tipo'},{k:'sc',l:'Alcance'},{k:'mod',l:'Modelo'},{k:'str',l:'Estrategia'},{k:'web',l:'Web'},{k:'wr',l:'Rol Web'},{k:'red',l:'Redes'},{k:'as',l:'Activos'},{k:'con',l:'Contenido'},{k:'bc',l:'Mejor Performance'},{k:'fr',l:'Frecuencia'},{k:'pa',l:'Pauta'},{k:'cta',l:'CTA'},{k:'mat',l:'Madurez'},{k:'md',l:'Detalle'}];document.getElementById('cmpRes').innerHTML=[a,b].map(d=>`<div class="cmp-card"><h3>${d.n}</h3>${fs.map(f=>`<div class="cmp-row"><div class="cmp-l">${f.l}</div><div class="cmp-v">${f.k==='mat'?matBadge(d[f.k]):d[f.k]}</div></div>`).join('')}</div>`).join('')}

// ==================== INSIGHTS ====================
const insights=[
{n:1,t:"Las marcas que centralizan mascotas bajo marca paraguas (TQPets 9.4K, Purina EC) superan a las que fragmentan. Bioalimentar con 6+ cuentas sumando <10K vs TQPets con 1 cuenta = 9.4K. Centralizar es la decisión.",tags:["mascotas"]},
{n:2,t:"Bioalimentar tiene ventaja competitiva real con e-commerce (Cani.bio) que ni Pronaca ni Purina tienen en EC. Debe explotarse con pauta de conversión.",tags:["mascotas"]},
{n:3,t:"En B2B pecuario, la digitalización del servicio (portales, pedidos online, formación) genera más valor que redes. Solla e Italcol lideran por esto. Biobalanceados necesita servicio digital.",tags:["pecuario"]},
{n:4,t:"LinkedIn es el canal más subutilizado en B2B pecuario EC. Solo Pronaca, Italcol, ADM lo usan. Bioalimentar tiene LinkedIn corporativo pero necesita contenido propio de Biobalanceados para posicionarse como thought leader en nutrición multiespecie.",tags:["pecuario"]},
{n:5,t:"Bioalimentar tiene el funnel de conversión B2B digital más completo del mercado local: pauta Meta → WhatsApp bot automatizado → CRM Bitrix24 → derivación a asesor comercial → conversión a punto de venta. Ecuaquímica integra WhatsApp pero sin automatización ni CRM. Ningún otro competidor ecuatoriano tiene esta trazabilidad de lead a venta.",tags:["pecuario","mascotas"]},
{n:6,t:"Confusión Cani/Mambo y Nutritec/Gatuco diluye posicionamiento en digital. O diferenciar radicalmente, o consolidar bajo arquitectura clara.",tags:["mascotas"]},
{n:7,t:"TikTok subutilizado por TODO el mercado. Natural Feed, Bal. Nutritivos y Nutriup apostaron y capturan productores jóvenes. First mover advantage disponible.",tags:["pecuario","mascotas"]},
{n:8,t:"Bioalimentar tiene la narrativa más potente sin explotar: 100% ecuatoriana, ~60 años, planta más moderna Pacífico Sur, I+D real, Proyecto Asia. No se cuenta en digital.",tags:["pecuario","mascotas"]},
{n:9,t:"Canal veterinario como prescriptor (Royal Canin B2B2C) no explorado localmente. Cani.bio tiene 'Educadores' — activar programa de recomendadores sería diferenciador.",tags:["mascotas"]},
{n:10,t:"Formación técnica digital (Universidad Italcol, formaciones Solla) genera fidelización B2B más duradera que cualquier campaña en redes. Bioalimentar tiene el expertise para hacerlo.",tags:["pecuario"]},
{n:11,t:"E-commerce en pecuario B2B es diferenciador real: solo Potenza y Nutros lo tienen. Hub digital de Bioalimentar tiene oportunidad de ser el primero de los grandes en ofrecer venta directa online.",tags:["pecuario"]},
{n:12,t:"Absorción de Avesca/Nutravan por Pronaca (2021) refuerza concentración del mercado. Bioalimentar debe acelerar diferenciación digital — el mercado se consolida.",tags:["pecuario"]},
{n:13,t:"Molinos Champion/Wayne es nuevo referente B2B: blog técnico, casa de marcas, doble IG. El contenido educativo y separación por segmento genera valor digital real incluso en pecuario.",tags:["pecuario"]},
{n:14,t:"LinkedIn activo en empresas familiares (Balgran, Aliforte) = señal de profesionalización. Bioalimentar con ~60 años e I+D tiene más contenido para LinkedIn que cualquiera pero lo desaprovecha.",tags:["pecuario"]},
{n:15,t:"El Hub digital en desarrollo de Bioalimentar cambia la trayectoria pero no infla la evaluación. El Hub genera potencial, no resultados aún. La ejecución determinará si sube de MEDIO a ALTO en 6-12 meses.",tags:["pecuario","mascotas"]}
];

function renderInsights(){document.getElementById('insBox').innerHTML=insights.map(i=>`<div class="ib" style="border-left-color:${i.tags.includes('pecuario')&&i.tags.includes('mascotas')?'var(--orange)':i.tags.includes('pecuario')?'var(--pec)':'var(--masc)'}"><p><strong>INSIGHT ${i.n}:</strong> ${i.t}</p><div style="margin-top:6px">${i.tags.map(t=>`<span class="tag tag-${t==='pecuario'?'pec':'masc'}">${t.toUpperCase()}</span>`).join('')}</div></div>`).join('')}

// ==================== EMPRESAS EXPANDABLES ====================
function renderEmpresas(){const c=document.getElementById('empBox');c.innerHTML=D.filter(d=>d.mat!=='N/A').map(d=>`<div class="exp emp-i" data-cats="${d.cat.join(',')}"><div class="exp-h" onclick="this.parentElement.classList.toggle('open')"><div class="exp-t">${typBadge(d.t)} ${matBadge(d.mat)} <span style="margin-left:3px">${d.n}</span> <span style="color:var(--g400);font-weight:400;font-size:11px">${d.sc}</span></div><div class="exp-a">▶</div></div><div class="exp-b"><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:8px 0 14px"><div><strong style="font-size:10px;color:var(--g500)">MODELO:</strong><br><span style="font-size:12px">${d.mod}</span></div><div><strong style="font-size:10px;color:var(--g500)">ACTIVOS:</strong><br><span style="font-size:12px">${d.as}</span></div></div><p style="font-size:12px;color:var(--g700);margin-bottom:8px"><strong>Estrategia:</strong> ${d.str}</p><p style="font-size:12px;color:var(--g700);margin-bottom:8px"><strong>Web:</strong> ${d.web} — <em>${d.wr}</em></p><p style="font-size:12px;color:var(--g700);margin-bottom:8px"><strong>Redes:</strong> ${d.red}</p><p style="font-size:12px;color:var(--g700);margin-bottom:8px"><strong>Contenido:</strong> ${d.con}. <strong>Mejor:</strong> ${d.bc}</p><p style="font-size:12px;color:var(--g700);margin-bottom:8px"><strong>Frecuencia:</strong> ${d.fr} | <strong>Pauta:</strong> ${d.pa}</p><p style="font-size:12px;color:var(--g700)"><strong>CTA:</strong> ${d.cta}</p><p style="font-size:12px;color:var(--g700);margin-top:6px"><strong>Madurez:</strong> ${d.md}</p></div></div>`).join('')}
function filterEmp(cat){document.querySelectorAll('#empTabs .tb').forEach(b=>b.classList.remove('active'));event.target.classList.add('active');document.querySelectorAll('.emp-i').forEach(el=>{if(cat==='all'){el.style.display='';return}el.style.display=el.dataset.cats.includes(cat)?'':'none'})}

// ==================== REFERENTES ====================
function renderRef(){
const pecR=[{s:"LOCAL",n:"Pronaca / Almacenes India",w:"Integración vertical + India hub físico-digital. Formaciones, coworking, asesoría técnica.",tk:"Modelo India. Formaciones como contenido. LinkedIn con propósito."},{s:"REGIONAL",n:"Solla (Colombia)",w:"E-commerce Plaza Campo. Portal clientes. Formaciones.",tk:"E-commerce B2B. Digitalización servicio al cliente."},{s:"GLOBAL",n:"ADM / Cargill / Trouw",w:"Thought leadership. LinkedIn. Contenido ESG.",tk:"LinkedIn thought leadership. Contenido ESG."}];
const mascR=[{s:"LOCAL",n:"TQPets (Pronaca)",w:"Único ecosistema mascotas integrado EC.",tk:"Marca paraguas. Guía PetLover. Club registro."},{s:"LOCAL",n:"Purina Ecuador",w:"Contenido más profundo EC. Multi-marca.",tk:"Profundidad contenido. Secciones razas. SEO."},{s:"REGIONAL",n:"Vital Can (Argentina)",w:"Multi-marca regional. TikTok nativo.",tk:"TikTok nativo regional. Diferenciación marcas."},{s:"REGIONAL",n:"Nutrique (Argentina)",w:"Premium científico.",tk:"Contenido técnico-científico diferenciador."},{s:"GLOBAL",n:"Royal Canin",w:"B2B2C vía veterinarios. Herramientas raza/necesidad.",tk:"Canal vet prescriptor. Herramientas interactivas."}];
const render=data=>data.map(r=>`<div class="exp open"><div class="exp-h" onclick="this.parentElement.classList.toggle('open')"><div class="exp-t"><span class="badge" style="background:${r.s==='LOCAL'?'var(--green-l)':r.s==='REGIONAL'?'var(--blue-l)':'var(--orange-l)'};color:${r.s==='LOCAL'?'var(--green)':r.s==='REGIONAL'?'var(--blue)':'var(--orange)'}">${r.s}</span>${r.n}</div><div class="exp-a">▶</div></div><div class="exp-b"><p style="font-size:13px;color:var(--g700);margin-bottom:8px"><strong>Por qué:</strong> ${r.w}</p><div class="ib"><p><strong>Qué tomar Bioalimentar:</strong> ${r.tk}</p></div></div></div>`).join('');
document.getElementById('refPec').innerHTML=render(pecR);
document.getElementById('refMasc').innerHTML=render(mascR)}
function showRefTab(id){document.querySelectorAll('#sec-referentes .tab-c').forEach(t=>t.classList.remove('active'));document.querySelectorAll('#sec-referentes .tb').forEach(b=>b.classList.remove('active'));document.getElementById(id).classList.add('active');event.target.classList.add('active')}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded',()=>{
renderTable(D.filter(d=>d.mat!=='N/A'));
initCharts();initMap();renderInsights();renderEmpresas();initComp();renderRef();

// KPIs
const active=D.filter(d=>d.mat!=='N/A');
document.getElementById('kTotal').textContent=active.length;
document.getElementById('kWA').textContent=Math.round(active.filter(d=>d.wa).length/active.length*100)+'%';
const avg=active.reduce((a,d)=>a+matLevel(d.mat),0)/active.length;
document.getElementById('kAvg').textContent=avg>=4?'Medio-Alto':avg>=3?'Medio':avg>=2?'Medio-Bajo':'Bajo';
});
