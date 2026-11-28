// Láminas 00–06
{ // encabezado de la página
  page.children.filter(n=>n.name==='Encabezado').forEach(n=>n.remove());
  const h=figma.createFrame();h.name='Encabezado';h.resize(5480,300);h.x=0;h.y=0;h.fills=fill(C.bg);h.cornerRadius=28;page.appendChild(h);
  T(h,'PITCH · PRESENTACIÓN POR LÁMINAS',72,70,22,'b',C.lima);
  T(h,'Match de ruta · 20 láminas y el comercial de 40 segundos',72,108,64,'t',C.white,3000);
  T(h,'Versión estática para revisar. La versión animada, con música, es el archivo match-de-ruta-pitch.html. Se lee de izquierda a derecha, fila por fila.',72,200,26,'r',C.muted,3200);
}
{ const s=slide(0,'Comercial (storyboard)');
  eyebrow(s,'Comercial · 40 segundos');title(s,'El comercial, |escena por escena.');
  const P=[['0–3 s','9:47 p. m. «Martes. Sales de clase.» «Te faltan dos buses para llegar a casa.»'],['3–8 s','El paradero, vacío. Daniela piensa: «¿Alguien más va para Bosa?» La app dice cuándo llega el bus, no quién te acompaña.'],['8–12 s','«No falta información.» (se tacha) «Falta compañía.»'],['12–22 s','Chat en Match: «¿Vamos juntas hasta el portal?» · «¡Dale! Te espero en la portería». Punto seguro, foto y código: «¿Es Laura?»'],['22–31 s','El trayecto: la mamá recibe «Daniela va con Laura M.». Laura: «¡Avísame cuando llegues!». «Daniela llegó a las 10:40 p. m.»'],['31–40 s','«Nadie espera solo.» Logo de Match: compañía verificada para los trayectos de noche.']];
  P.forEach(([t,d],i)=>cardT(s,72+(i%3)*384,200+Math.floor(i/3)*236,368,220,null,d,{tag:t,kind:i===5?'l':'v',bs:18,bodyColor:C.soft}));
  T(s,'En la presentación va animado, en pantalla completa y con música generada en el navegador.',72,680,14,'r',C.muted);
}
{ const s=slide(1,'Portada');
  circle(s,690,70,580,C.violet);
  await phone(s,'125:36',840,96,250,-3);
  logo(s,72,220,84,false);
  title(s,'Compañía verificada para los trayectos de noche.',350,54,600);
  T(s,'Juan Camilo Orozco Galindo\nDiseño e Interacción · Taller 5 · 2026',72,600,16,'r',C.muted,500);
}
{ const s=slide(2,'El problema');
  eyebrow(s,'El problema');title(s,'El miedo no está en el bus. |Está en la espera.',92,56,700);
  const X=[112,278,444,610,776,942,1108],Y=[466,382,424,340,298,298,508];
  const z=box(s,712,272,296,250,C.violet,null,20);const zt=T(z,'Aquí entra Match',0,216,16,'b',C.white,296);zt.textAlignHorizontal='CENTER';
  const v=figma.createVector();v.vectorPaths=[{windingRule:'NONE',data:'M '+X.map((x,i)=>x+' '+Y[i]).join(' L ')}];v.strokes=fill(C.white);v.strokeWeight=3;v.fills=[];s.appendChild(v);v.x=Math.min(...X);v.y=Math.min(...Y);
  X.forEach((x,i)=>{const hot=i===4||i===5;circle(s,x-(hot?10:8),Y[i]-(hot?10:8),hot?20:16,hot?C.lima:C.bg,hot?null:C.white);});
  const L=[['9:00','Sale de clase'],['9:05','Calle oscura'],['9:15','40 min de pie'],['9:55','Llega al portal'],['10:00','Espera el alimentador'],['10:30','Camina a casa'],['10:40','«Llegué»']];
  L.forEach(([h,l],i)=>{const a=T(s,h,X[i]-80,550,16,'b',C.white,160);a.textAlignHorizontal='CENTER';const b=T(s,l,X[i]-80,574,14,'r',C.muted,160);b.textAlignHorizontal='CENTER';});
  T(s,'Trayecto de Daniela, 22 años, de Chapinero a Bosa. Persona construida con 5 entrevistas; la curva muestra su tensión, no una medición.',72,624,14,'r',C.muted,1100);
  foot(s,2,'La idea');
}
{ const s=slide(3,'Lo que encontré');
  eyebrow(s,'Lo que encontré');
  const big=T(s,'5 de 5',72,110,150,'t',C.white);big.setRangeFills(2,4,fill(C.violet));
  T(s,'usan apps de rutas y aun así sienten miedo.',72,290,27,'s',C.white,440);
  T(s,'5 entrevistas a personas de 21 a 25 años que dependen del transporte público de noche. Sirven para encontrar patrones, no para generalizar.',72,400,14,'r',C.muted,440);
  const R=[['5/5',5,'cuentan un incidente concreto que vivieron.'],['4/5',4,'cambiaron de plan alguna vez: moto, carro o dormir donde un amigo.'],['3 y 2',-1,'Las 3 mujeres hablan de violencia sexual; los 2 hombres, de robo.'],['4/5',4,'ya avisan a alguien, pero a mano: ubicación o mensaje.'],['0/5',0,'eligen dónde esperar por una app. Eligen por la luz y la gente.']];
  R.forEach(([n,k,t],i)=>{const y=120+i*96;T(s,n,600,y,30,'t',C.white);for(let j=0;j<5;j++){const r=figma.createRectangle();r.resize(14,30);r.cornerRadius=4;r.x=700+j*18;r.y=y+4;r.fills=fill(k<0?(j<3?C.soft2:C.lima):(j<k?C.lima:C.s2));s.appendChild(r);}T(s,t,810,y+2,18,'r',C.soft,400);const l=figma.createRectangle();l.resize(608,1);l.x=600;l.y=y+80;l.fills=fill('#2a2645');s.appendChild(l);});
  foot(s,3,'La idea');
}
{ const s=slide(4,'¿Qué es?');
  eyebrow(s,'¿Qué es?',C.lima,150);
  const a=T(s,'No falta información.',72,190,92,'t','#6f6a8a');const st=figma.createRectangle();st.resize(a.width+12,10);st.x=66;st.y=190+a.height*.52;st.fills=fill(C.lima);s.appendChild(st);
  T(s,'Falta |compañía.',72,300,92,'t',C.white);
  T(s,'Match conecta a estudiantes y trabajadores con personas verificadas de su universidad, su trabajo o su círculo que hacen el mismo trayecto a la misma hora.',72,440,25,'r',C.soft,760);
  const g=figma.createNodeFromSvg(LOGO(false));g.rescale(200/72);s.appendChild(g);g.x=960;g.y=200;
  foot(s,4,'La idea');
}
{ const s=slide(5,'Cómo funciona');
  eyebrow(s,'Cómo funciona');title(s,'Cuatro pasos, de la verificación a la llegada.',92,44);
  const S=[['131:623','Te verificas','Correo institucional o dos avales de personas ya verificadas.'],['132:955','Guardas tu ruta','Tramos, hora de salida y días. Rango de ± 15 minutos.'],['132:1376','Haces match','Ves quién comparte tu tramo según tu modo de compañía. Las dos aceptan.'],['133:1349','Viajan y avisas','La ubicación solo dura el trayecto y se apaga al llegar.']];
  for(let i=0;i<4;i++){const x=72+i*284;await phone(s,S[i][0],x,170,150);const c=circle(s,x+170,180,40,C.lima);const n=T(s,String(i+1),x+170,186,20,'b',C.bg,40);n.textAlignHorizontal='CENTER';T(s,S[i][1],x+170,236,20,'b',C.white,100);T(s,S[i][2],x,520,15,'r',C.muted,250);}
  foot(s,5,'La idea');
}
{ const s=slide(6,'A quién va dirigida');
  eyebrow(s,'¿A quién va dirigida?');title(s,'A quien sale de noche y depende del |transporte público.',92,44,1100);
  cardT(s,72,210,300,230,'Estudiantes y trabajadores','Salen de clase o del turno de noche y combinan troncal, alimentador o SITP. Primero, las mujeres: son las más expuestas.',{tag:'Público objetivo',kind:'l',fill:C.violet,stroke:null,bodyColor:C.soft2});
  [['La institución','La universidad o la empresa verifica a su gente con el correo.'],['El círculo cercano','Quien no tiene correo institucional entra con dos avales.'],['Quien espera en casa','Hasta 3 contactos reciben los avisos sin instalar la app.']].forEach(([t,d],i)=>cardT(s,388+i*276,210,260,230,t,d,{tag:'Comunidad'}));
  [['2.723.364','estudiantes de educación superior en Colombia en 2025.','SNIES, Ministerio de Educación'],['62,7 %','en Bogotá considera que TransMilenio no es seguro; entre las mujeres, 66,6 %.','Encuesta de Percepción y Victimización 2025, CCB'],['52 %','de las mujeres vivió acoso sexual en el transporte público; los hombres, 16 %.','Encuesta de Acoso Sexual Callejero 2025, Veeduría Distrital']].forEach(([n,t,f],i)=>{const b=box(s,72+i*380,460,364,190);T(b,n,20,18,38,'t',C.lima);T(b,t,20,70,15,'r',C.soft,324);T(b,f,20,150,11,'r',C.muted,324);});
  foot(s,6,'La idea');
}
return 'ok';
