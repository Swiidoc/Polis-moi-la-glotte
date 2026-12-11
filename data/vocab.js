/* Vocabulaire d'entreprise, classé par thème et par niveau.
   Chaque mot : [espagnol, français] */
window.VOCAB = [
  { id: 'empresa', level: 'A1', emoji: '🏢', title: 'L\'entreprise', words: [
    ['la empresa', 'l\'entreprise'], ['el trabajo', 'le travail'], ['el jefe / la jefa', 'le / la chef'],
    ['el compañero', 'le collègue'], ['el empleado', 'l\'employé'], ['el cliente', 'le client'],
    ['el departamento', 'le service'], ['la oficina', 'le bureau'], ['el sueldo', 'le salaire'],
    ['el horario', 'l\'horaire'], ['la reunión', 'la réunion'], ['trabajar', 'travailler'],
    ['el puesto de trabajo', 'le poste'], ['la sede', 'le siège social']
  ] },
  { id: 'material', level: 'A1', emoji: '🖥️', title: 'Bureau et matériel', words: [
    ['el ordenador', 'l\'ordinateur'], ['el portátil', 'l\'ordinateur portable'], ['la pantalla', 'l\'écran'],
    ['el teclado', 'le clavier'], ['el ratón', 'la souris'], ['la impresora', 'l\'imprimante'],
    ['el móvil', 'le portable (téléphone)'], ['el cable', 'le câble'], ['el enchufe', 'la prise'],
    ['la mesa', 'la table, le bureau'], ['la silla', 'la chaise'], ['el cargador', 'le chargeur'],
    ['los auriculares', 'le casque, les écouteurs'], ['la tableta', 'la tablette']
  ] },
  { id: 'telefono', level: 'A2', emoji: '📞', title: 'Téléphone et e-mail', words: [
    ['llamar por teléfono', 'téléphoner'], ['¿Diga? / ¿Dígame?', 'Allô ?'], ['¿De parte de quién?', 'C\'est de la part de qui ?'],
    ['Le paso con…', 'Je vous passe…'], ['No cuelgue', 'Ne quittez pas'], ['colgar', 'raccrocher'],
    ['dejar un mensaje', 'laisser un message'], ['el correo electrónico', 'l\'e-mail'], ['el archivo adjunto', 'la pièce jointe'],
    ['reenviar', 'transférer'], ['responder', 'répondre'], ['el asunto', 'l\'objet (d\'un mail)'],
    ['la arroba', 'l\'arobase (@)'], ['el punto', 'le point']
  ] },
  { id: 'informatica', level: 'A2', emoji: '🌐', title: 'Informatique et réseaux', words: [
    ['la red', 'le réseau'], ['el servidor', 'le serveur'], ['el router / el enrutador', 'le routeur'],
    ['el conmutador / el switch', 'le commutateur'], ['la dirección IP', 'l\'adresse IP'], ['el cortafuegos', 'le pare-feu'],
    ['el sistema operativo', 'le système d\'exploitation'], ['el programa', 'le logiciel'], ['la base de datos', 'la base de données'],
    ['la copia de seguridad', 'la sauvegarde'], ['actualizar', 'mettre à jour'], ['descargar', 'télécharger'],
    ['reiniciar', 'redémarrer'], ['el usuario', 'l\'utilisateur'], ['la contraseña', 'le mot de passe'],
    ['iniciar sesión', 'se connecter'], ['la nube', 'le cloud'], ['el disco duro', 'le disque dur']
  ] },
  { id: 'soporte', level: 'B1', emoji: '🛠️', title: 'Support et dépannage', words: [
    ['la avería', 'la panne'], ['la incidencia', 'l\'incident, le ticket'], ['el fallo', 'la défaillance, le bug'],
    ['no funciona', 'ça ne marche pas'], ['está caído', 'il est en panne (serveur)'], ['arreglar / reparar', 'réparer'],
    ['el soporte técnico', 'le support technique'], ['solucionar', 'résoudre'], ['el mensaje de error', 'le message d\'erreur'],
    ['bloquearse / colgarse', 'planter, se figer'], ['el técnico', 'le technicien'], ['el parche', 'le correctif'],
    ['la conexión', 'la connexion'], ['el usuario final', 'l\'utilisateur final']
  ] },
  { id: 'ciber', level: 'B1', emoji: '🔐', title: 'Cybersécurité', words: [
    ['la ciberseguridad', 'la cybersécurité'], ['el ataque', 'l\'attaque'], ['el virus / el malware', 'le virus / le logiciel malveillant'],
    ['el correo de phishing', 'le mail d\'hameçonnage'], ['el secuestro de datos (ransomware)', 'le rançongiciel'], ['la brecha de seguridad', 'la faille de sécurité'],
    ['los datos personales', 'les données personnelles'], ['cifrar', 'chiffrer'], ['la autenticación de dos factores', 'l\'authentification à deux facteurs'],
    ['la vulnerabilidad', 'la vulnérabilité'], ['el hacker / el pirata informático', 'le pirate informatique'], ['proteger', 'protéger'],
    ['la copia de respaldo', 'la sauvegarde (copie)'], ['el RGPD', 'le RGPD']
  ] },
  { id: 'reuniones', level: 'B1', emoji: '📋', title: 'Réunions et projets', words: [
    ['el proyecto', 'le projet'], ['el plazo', 'le délai'], ['la fecha límite', 'la date limite'],
    ['el orden del día', 'l\'ordre du jour'], ['el presupuesto', 'le budget, le devis'], ['el informe', 'le rapport'],
    ['la propuesta', 'la proposition'], ['el objetivo', 'l\'objectif'], ['la tarea', 'la tâche'],
    ['el equipo', 'l\'équipe / le matériel'], ['llevar a cabo', 'réaliser'], ['el seguimiento', 'le suivi'],
    ['el cliente potencial', 'le prospect'], ['la puesta en marcha', 'la mise en route']
  ] },
  { id: 'entrevista', level: 'B1', emoji: '🤝', title: 'Entretien d\'embauche et stage', words: [
    ['la entrevista de trabajo', 'l\'entretien d\'embauche'], ['el currículum (CV)', 'le CV'], ['la carta de presentación', 'la lettre de motivation'],
    ['las prácticas', 'le stage'], ['el / la tutor·a', 'le / la tuteur·rice'], ['la formación', 'la formation'],
    ['la experiencia laboral', 'l\'expérience professionnelle'], ['las competencias', 'les compétences'], ['el puesto', 'le poste'],
    ['el contrato', 'le contrat'], ['el período de prueba', 'la période d\'essai'], ['contratar', 'embaucher'],
    ['el punto fuerte', 'le point fort'], ['trabajar en equipo', 'travailler en équipe']
  ] },
  { id: 'clientes', level: 'B1', emoji: '😊', title: 'Clients et service', words: [
    ['atender a un cliente', 's\'occuper d\'un client'], ['la queja / la reclamación', 'la réclamation'], ['el pedido', 'la commande'],
    ['la factura', 'la facture'], ['el plazo de entrega', 'le délai de livraison'], ['la garantía', 'la garantie'],
    ['el servicio de atención al cliente', 'le service client'], ['disculparse', 's\'excuser'], ['Lamentamos las molestias', 'Nous sommes désolés pour la gêne'],
    ['el descuento', 'la remise'], ['el precio', 'le prix'], ['satisfecho', 'satisfait'],
    ['devolver', 'rendre, rembourser'], ['el reembolso', 'le remboursement']
  ] },
  { id: 'negocios', level: 'B2', emoji: '📈', title: 'Économie et commerce', words: [
    ['la facturación', 'le chiffre d\'affaires'], ['los beneficios', 'les bénéfices'], ['las pérdidas', 'les pertes'],
    ['la competencia', 'la concurrence'], ['el mercado', 'le marché'], ['la inversión', 'l\'investissement'],
    ['el proveedor', 'le fournisseur'], ['la subcontratación', 'la sous-traitance'], ['la plantilla', 'l\'effectif, le personnel'],
    ['el teletrabajo', 'le télétravail'], ['la transformación digital', 'la transformation numérique'], ['la pyme', 'la PME'],
    ['el autónomo', 'l\'indépendant'], ['el comercio electrónico', 'le e-commerce']
  ] },
  { id: 'viajes', level: 'A2', emoji: '✈️', title: 'Déplacements professionnels', words: [
    ['el viaje de negocios', 'le voyage d\'affaires'], ['el billete', 'le billet'], ['el vuelo', 'le vol'],
    ['el aeropuerto', 'l\'aéroport'], ['la reserva', 'la réservation'], ['el hotel', 'l\'hôtel'],
    ['la habitación', 'la chambre'], ['la tarjeta de embarque', 'la carte d\'embarquement'], ['el retraso', 'le retard'],
    ['la estación de tren', 'la gare'], ['alquilar un coche', 'louer une voiture'], ['la dieta', 'l\'indemnité de déplacement']
  ] },
  { id: 'ia', level: 'B2', emoji: '🤖', title: 'Numérique et société', words: [
    ['la inteligencia artificial', 'l\'intelligence artificielle'], ['las redes sociales', 'les réseaux sociaux'], ['la privacidad', 'la vie privée'],
    ['la brecha digital', 'la fracture numérique'], ['el algoritmo', 'l\'algorithme'], ['la desinformación', 'la désinformation'],
    ['los bulos', 'les fake news (Esp.)'], ['el ciberacoso', 'le cyberharcèlement'], ['el teletrabajo', 'le télétravail'],
    ['la huella digital', 'l\'empreinte numérique'], ['automatizar', 'automatiser'], ['el empleo', 'l\'emploi']
  ] }
];
