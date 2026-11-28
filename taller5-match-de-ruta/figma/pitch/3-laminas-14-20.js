// Láminas 14–20 y verificación
{ const s=slide(14,'Valor comercial');
  eyebrow(s,'Valor comercial estimado');title(s,'Un estimado con los supuestos |a la vista.',92,48);
  [['Año 1 · piloto','','$0','1 universidad, sin cobro durante un semestre. Se mide si de verdad hay compañía en cada tramo.',C.s1,'#2a2645'],['Año 2','v','$96,8 M','3 universidades: $72 M en licencias + 300 personas en Plus: $24,8 M.',C.s1,'#2a2645'],['Año 3','l','$322,8 M','10 instituciones: $240 M en licencias + 1.000 personas en Plus: $82,8 M.',C.s1,C.lima]].forEach(([t,k,n,d,f,st],i)=>cardT(s,72+i*380,180,364,200,null,d,{tag:t,kind:k,big:n,bigSize:50,fill:f,stroke:st,bs:15}));
  table(s,72,410,[300,836],[['Supuestos','Cada institución tiene 20.000 personas; el 10 % usa la app y el 5 % de quienes la usan paga Plus.'],['Techo de referencia','2.723.364 estudiantes × $1.200 = $3.268 millones al año, si todas las instituciones del país la usaran. Es un tope, no una meta.'],['Falta calcular','Costos: SMS de verificación, servidores, moderación de reportes y soporte.']],{fs:17});
  foot(s,14,'La idea');
}
{ const s=slide(15,'El primer paso',C.violet);
  eyebrow(s,'El primer paso',C.lima,130);title(s,'Un piloto en una universidad.',162,62);
  T(s,'La primera versión tiene tres partes. Lo demás llega después.',72,250,22,'r',C.white,900);
  [['1 · Registro','Te verificas','Correo institucional o dos avales.'],['2 · Match','Ruta, horario y confirmación mutua','La app muestra quién hace tu mismo tramo.'],['3 · Trayecto','Ubicación temporal','Dura el trayecto, se apaga al llegar y se puede dejar de compartir.']].forEach(([t,h,d],i)=>cardT(s,72+i*380,320,364,190,h,d,{tag:t,kind:'v',fill:C.bg,stroke:null}));
  T(s,'Por validar con usuarias: preguntar «¿Todo bien?» a los 15 minutos de retraso, máximo 3 contactos y máximo 5 avales por persona.',72,540,17,'r',C.soft2,1130);
  foot(s,15,'La idea');
}
{ const s=slide(16,'Cómo se construyó');
  eyebrow(s,'Proceso');title(s,'De 5 entrevistas a 90 pantallas.',92,46);
  const N=[['5','Entrevistas','6 hallazgos y el problema replanteado.'],['16','Ideas','Priorizadas para definir la primera versión.'],['39','Wireframes v1','En gris, para probar el orden.'],['82','Wireframes v2','Todas las fases, tras la revisión.'],['18','Componentes','Con estados y una sola biblioteca de color.'],['90','Pantallas en alta','9 flujos con textos reales.'],['7','Recorridos','Prototipo navegable.']];
  const ln=figma.createRectangle();ln.resize(1136,3);ln.x=72;ln.y=176;ln.fills=fill(C.violet);s.appendChild(ln);
  N.forEach(([n,t,d],i)=>{const x=72+i*162;circle(s,x,168,19,C.bg,C.violet);T(s,n,x,200,34,'t',C.white);T(s,t,x,242,16,'b',C.white,150);T(s,d,x,266,13,'r',C.muted,146);});
  const V=[['32:39','Versión 1 · octubre'],['79:60','Versión 2 · tras el 24 de octubre'],['132:1376','Alta fidelidad · noviembre']];
  for(let i=0;i<3;i++){T(s,V[i][1],72+i*300,340,14,'b',i===2?C.lima:C.soft);await phone(s,V[i][0],72+i*300,366,140);}
  T(s,'La misma pantalla, «Personas compatibles», en las tres versiones. Más comparaciones en la página «Evolución del proyecto».',980,420,15,'r',C.muted,230);
  foot(s,16,'El proceso');
}
{ const s=slide(17,'Sistema de diseño');
  eyebrow(s,'Sistema de diseño');title(s,'Una pieza se cambia una vez y se actualiza en todo.',92,44);
  const b1=box(s,72,180,580,190);T(b1,'Color',24,20,21,'b',C.white);
  [['#14112b','900'],['#252140','800'],['#6f6a8a','500'],['#e7e4f2','200'],['#ffffff','0'],['#5b3df5','Primario'],['#eeebfe','Suave'],['#c8f560','Lima']].forEach(([c,l],i)=>{const r=figma.createRectangle();r.resize(58,50);r.cornerRadius=10;r.x=24+i*66;r.y=58;r.fills=fill(c);r.strokes=fill('#ffffff',.22);r.strokeWeight=1;b1.appendChild(r);T(b1,l,24+i*66,112,11,'r',C.muted);});
  T(b1,'Antes era blanco y negro puro, como Uber. Ahora los neutros llevan un tinte índigo de noche.',24,138,14,'r',C.muted,530);
  const b2=box(s,72,388,580,250);T(b2,'Tipografía · Bricolage Grotesque y Figtree',24,20,21,'b',C.white,530);T(b2,'Laura aceptó.',24,64,40,'t',C.white);T(b2,'Ya tienen chat, punto de encuentro y código.',24,124,16,'r',C.soft);T(b2,'No mostramos destino final, apellido ni celular.',24,156,12,'r',C.muted);
  const b3=box(s,672,180,536,190);T(b3,'El símbolo es el producto',24,20,21,'b',C.white);const g=figma.createNodeFromSvg(LOGO(false));g.rescale(84/72);b3.appendChild(g);g.x=24;g.y=66;T(b3,'Dos orígenes se unen en un tramo compartido y terminan en la llegada. Es la misma línea que aparece en las pantallas.',128,66,15,'r',C.muted,380);
  const b4=box(s,672,388,536,250);T(b4,'Componentes con estados',24,20,21,'b',C.white);
  [['Primario',C.white,C.bg],['Acento',C.violet,C.white],['Bloqueado',C.s2,'#6f6a8a']].forEach(([t,f,c],i)=>{const p=figma.createFrame();p.layoutMode='HORIZONTAL';p.primaryAxisSizingMode='AUTO';p.counterAxisSizingMode='AUTO';p.paddingLeft=p.paddingRight=18;p.paddingTop=p.paddingBottom=10;p.cornerRadius=999;p.fills=fill(f);const tt=figma.createText();tt.fontName=F.s;tt.characters=t;tt.fontSize=15;tt.fills=fill(c);p.appendChild(tt);b4.appendChild(p);p.x=24+i*130;p.y=64;});
  T(b4,'18 componentes con propiedades y variantes. La tarjeta de match lleva dentro la persona con su foto y dibuja los tramos con la línea del logo.',24,124,15,'r',C.muted,488);
  foot(s,17,'El proceso');
}
{ const s=slide(18,'Lo que cambió');
  eyebrow(s,'Lo que cambió en el camino');title(s,'Cada revisión movió el proyecto.',92,50);
  table(s,72,190,[420,716],[['«Se cruza con Moovit y con Uber»','Dejé la app de tiempos de llegada y los reportes por estación. El problema pasó de la información a la compañía.'],['24 de octubre · «Amplía todas las fases»','Pasé de 39 a 82 pantallas y diseñé lo que ve la persona que recibe los avisos.'],['7 de noviembre · Lineamientos','Pantalla de 412 de ancho, retícula de 4 columnas, textos reales y formularios con botón bloqueado y activo.'],['14 de noviembre · Componentes','Tarjetas con propiedades e instancias anidadas, y todo el color desde una biblioteca.'],['25 de noviembre · «Refuerza la seguridad y aléjate de Uber»','Foto y código al encontrarse, puntos seguros, modo de compañía e identidad de noche.']],{fs:17});
  foot(s,18,'El proceso');
}
{ const s=slide(19,'Lo que me quedó');
  eyebrow(s,'Lo que me quedó');title(s,'Cuatro cosas que me llevo.',92,50);
  [['El problema no era el que yo creía','Empecé pensando en los tiempos del bus. Las entrevistas me mostraron que era la soledad.'],['Diseñar los errores también es diseñar','Un código incorrecto o un match que no llega son pantallas, no excepciones.'],['El sistema ahorra trabajo','Cambiar un componente actualiza 90 pantallas. Sin eso no habría podido corregir a tiempo.'],['Mostrar menos es más difícil','En seguridad, decidir qué no se muestra pesa tanto como lo que sí.']].forEach(([t,d],i)=>cardT(s,72+(i%2)*576,180+Math.floor(i/2)*150,560,136,t,d));
  cardT(s,72,490,1136,120,'Lo que falta','Probar el prototipo con usuarias, definir el color final de la marca, validar con una universidad los precios del modelo mixto y comprobar que haya suficientes personas en cada ruta.',{stroke:C.line});
  foot(s,19,'El proceso');
}
{ const s=slide(20,'Cierre',C.violet);
  circle(s,600,110,640,C.soft2);
  await phone(s,'125:36',800,150,250,4);
  const gr=figma.createRectangle();gr.resize(1280,48);gr.x=0;gr.y=672;gr.fills=fill(C.bg);s.appendChild(gr);
  T(s,'Nadie espera solo.',72,84,118,'t',C.white,600);
  T(s,'Gracias. ¿Preguntas?',76,452,34,'s',C.white);
  T(s,'Juan Camilo Orozco Galindo · Diseño e Interacción · Taller 5',76,686,15,'r',C.muted,900);
}
const fr=page.children.filter(n=>n.type==='FRAME'&&/^\d\d · /.test(n.name));
let over=[];for(const f of fr){for(const c of f.children){if(c.x+c.width>1290||c.y+c.height>725)over.push(f.name+' > '+c.name+' '+Math.round(c.x+c.width)+'x'+Math.round(c.y+c.height));}}
return {laminas:fr.length,over};
