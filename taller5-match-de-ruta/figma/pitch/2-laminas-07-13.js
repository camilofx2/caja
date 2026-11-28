// Láminas 07–13
{ const s=slide(7,'Confianza');
  eyebrow(s,'¿Y si la persona del match es la peligrosa?');title(s,'La confianza se arma |por capas.',92,44,600);
  const L=[['Verificación doble','Correo de la institución o dos avales. Quien avala responde.'],['Modo de compañía','Solo mujeres, solo hombres o cualquier persona. Hay match solo si las dos coinciden.'],['Punto de encuentro seguro','La app solo propone lugares con vigilancia: porterías, recepciones y CAI.'],['Foto y código','Al encontrarse: ¿es la persona de la foto? ¿dijo el código?'],['Solo lo necesario','Sin destino, apellido ni celular. Reporte con bloqueo inmediato y atajo al 123.']];
  L.forEach(([t,d],i)=>{const b=box(s,72,190+i*94,600,84,C.s1,'#2a2645',16);circle(b,18,22,40,C.violet);const n=T(b,String(i+1),18,29,18,'b',C.white,40);n.textAlignHorizontal='CENTER';T(b,t,76,12,18,'b',C.white,500);T(b,d,76,38,14,'r',C.muted,500);});
  await phone(s,'132:1525',730,80,230,-3);await phone(s,'133:1316',960,100,230,3);
  foot(s,7,'La idea');
}
{ const s=slide(8,'Quien te espera',C.violet);
  await phone(s,'135:1973',80,70,230,-4);await phone(s,'135:1817',300,90,230,3);
  const e=T(s,'QUIEN TE ESPERA',620,190,15,'b',C.lima);e.letterSpacing={unit:'PERCENT',value:14};
  T(s,'Gloria no instala nada.',620,222,54,'t',C.white,600);
  T(s,'La mamá de Daniela recibe los avisos por WhatsApp y abre un enlace web: con quién va, por dónde y a qué hora llega.',620,300,22,'r',C.white,560);
  T(s,'Hasta 3 contactos de confianza. La página se apaga cuando Daniela llega y no queda historial.',620,420,18,'r',C.soft2,560);
  foot(s,8,'La idea');
}
{ const s=slide(9,'Impacto');
  eyebrow(s,'¿Qué impacto genera?');title(s,'De esperar sola |a llegar acompañada.',92,50);
  const h1=T(s,'HOY · LA NECESIDAD',72,200,13,'b',C.muted);h1.letterSpacing={unit:'PERCENT',value:12};
  const h2=T(s,'CON MATCH · LA TRANSFORMACIÓN',640,200,13,'b',C.lima);h2.letterSpacing={unit:'PERCENT',value:12};
  const y=table(s,72,230,[568,568],[['Espera el alimentador sola, en el momento de más tensión.','Espera con alguien verificado, en un punto con vigilancia.'],['Avisa a mano, o se le olvida apagar la ubicación.','Su contacto recibe los avisos solo y la ubicación se apaga al llegar.'],['Si se hace tarde, paga un carro o se queda donde una amiga (4 de 5).','Puede seguir en el transporte que ya paga, sin cambiar de plan.'],['La universidad no sabe cómo vuelve su gente a casa.','Bienestar con datos anónimos: qué franjas y tramos necesitan más apoyo.']]);
  T(s,'Cómo se mide en el piloto: porcentaje de trayectos acompañados, minutos de espera sola y percepción de seguridad antes y después.',72,y+16,14,'r',C.muted,1100);
  foot(s,9,'La idea');
}
{ const s=slide(10,'Propuesta de valor');
  eyebrow(s,'Propuesta de valor · frente a lo que ya existe');title(s,'Cada app resuelve una parte. |Ninguna te pone a alguien al lado.',92,48);
  const V=[['Moovit','Informa'],['Google Maps','Ubica y guía'],['Uber','Transporta'],['Life360','Vigila'],['bSafe','Reacciona'],['Waze Carpool','Cerró en 2022'],['Match','Acompaña']];
  V.forEach(([a,b],i)=>{const me=i===6;const bx=box(s,72+i*162,250-(me?10:0),150,120,me?C.violet:C.s1,me?null:'#2a2645',18);const t1=T(bx,a,0,30,14,'r',me?C.soft2:C.muted,150);t1.textAlignHorizontal='CENTER';const t2=T(bx,b,8,56,19,'b',i===5?C.muted:C.white,134);t2.textAlignHorizontal='CENTER';});
  [['Empareja por tramo y horario','En transporte público, no en carro.'],['Verificación doble','Institución y avales del círculo cercano.'],['Compañía en la espera','El paradero es el momento de más tensión y nadie lo cubre.']].forEach(([t,d],i)=>cardT(s,72+i*380,410,364,150,t,d,{tag:'Solo Match',kind:'l'}));
  T(s,'Propuesta de valor: a quien depende del transporte público de noche, Match lo conecta con alguien verificado de su comunidad que hace su mismo tramo.',72,590,16,'s',C.soft,1130);
  foot(s,10,'La idea');
}
{ const s=slide(11,'Beneficios');
  eyebrow(s,'Beneficios',C.lima,140);title(s,'Gana quien viaja, quien espera |y quien verifica.',172,50);
  const B=[['Quien viaja','v',['Compañía en la espera y en el trayecto.','Lo esencial es gratis.','Nadie ve su destino, apellido ni celular.','Sigue en el transporte que ya paga.']],['Quien espera en casa','v',['Sabe con quién va y que llegó.','No instala nada: WhatsApp o SMS y un enlace.','Si hay retraso, recibe la última ubicación.']],['La universidad o empresa','l',['Una acción de bienestar concreta para su comunidad.','Datos anónimos para pedir luz, vigilancia o rutas.','La Ley 30 (art. 118) pide destinar al menos el 2 % del presupuesto de funcionamiento a bienestar.']]];
  B.forEach(([t,k,l],i)=>cardT(s,72+i*380,270,364,290,null,l.map(x=>'•  '+x).join('\n'),{tag:t,kind:k,bs:17,bodyColor:C.soft}));
  foot(s,11,'La idea');
}
{ const s=slide(12,'Riesgos');
  eyebrow(s,'Riesgos',C.lima,190);title(s,'Lo que puede fallar y cómo lo abordo.',222,50);
  table(s,72,320,[330,806],[['Que no haya nadie en tu ruta','Empezar en una universidad piloto, emparejar por tramo y no por ruta completa, y usar un rango de ± 15 minutos que se puede ampliar.'],['Suplantación','Foto tomada en el momento, código de encuentro y reporte con bloqueo inmediato.'],['Exponer la rutina','Solo se ve el tramo en común, y solo lo ven personas verificadas y compatibles.']]);
  foot(s,12,'La idea');
}
{ const s=slide(13,'Modelo de negocio');
  eyebrow(s,'Modelo de negocio · mixto');title(s,'La seguridad es gratis. |Pagan la comodidad y la institución.',92,46,700);
  const P=[['Gratis siempre','l','$0','',['Verificación y match','Punto seguro, foto y código','Contactos avisados','Reporte, bloqueo y atajo al 123'],'El benchmarking mostró que cobrar por sentirse seguro genera desconfianza.',C.s1],['Match Plus · persona','v','$6.900',' al mes',['Rutas guardadas sin límite (gratis: 2)','Compañía frecuente: programar la semana','Filtros extra: facultad y carrera','Personalizar el perfil'],'Menos que dos pasajes de TransMilenio ($7.100). Plan anual: $59.000.',C.s1],['Licencia institucional','l','$1.200',' por estudiante al año',['Verificación con su dominio de correo','Sus porterías como puntos seguros','Panel con datos anónimos','Acompañamiento en el lanzamiento'],'Universidad de 20.000 estudiantes: $24 millones al año.',C.violet]];
  P.forEach(([tg,k,pr,un,l,n,f],i)=>{const b=box(s,72+i*380,230,364,340,f,f===C.violet?null:'#2a2645');tag(b,tg,24,22,k);const pt=T(b,pr,24,62,44,'t',C.white);if(un)T(b,un,30+pt.width,82,15,'s',f===C.violet?C.soft2:C.muted);T(b,l.map(x=>'•  '+x).join('\n'),24,124,16,'r',C.soft,316);T(b,n,24,270,13,'r',f===C.violet?C.soft2:C.muted,316);});
  T(s,'Precios propuestos para validar. Referencias: pasaje de TransMilenio 2026, $3.550 (Alcaldía de Bogotá); salario mínimo 2026, $1.750.905 (Decreto 1469 de 2025): Match Plus equivale al 0,39 %.',72,592,13,'r',C.muted,1130);
  foot(s,13,'La idea');
}
return 'ok';
