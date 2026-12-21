
    // 3D VIEWS: safe to change colors and atom radii. Do not edit the loader
    // or renderer unless you are fixing a 3D model bug.
    const modelContainers = [...document.querySelectorAll(".molecule-model")];
    const bohrModelContainer=document.getElementById("bohrModelStage");
    const ionModelContainer=document.getElementById("ionModel");
    const showLoadError = (container, error) => {
      console.error("Could not initialize the Three.js molecule view:", error);
      container.classList.add("model-error");
      container.textContent = "The 3D model could not load. Check your connection and reload the page.";
    };
    const showIonModelError = error => {
      console.error("Could not initialize the Three.js ion view:",error);
      document.getElementById("ionVisual").classList.add("model-error");
      ionModelContainer.textContent="The 3D model could not load. Check your connection and reload the page.";
    };
    const showBohrModelError = error => {
      console.error("Could not initialize the Three.js Bohr model:",error);
      bohrModelContainer.classList.add("model-error");
      bohrModelContainer.textContent="The 3D model could not load. Check your connection and reload the page.";
    };

    try {
      const THREE = await import("./vendor/three.module.js");
      const atomColors = {
        A:0x9be4d0,X:0xb69ce5,
        H: 0xf0eee8, Be: 0x79a89a, B: 0xe7a399, C: 0x8e989e, N: 0x739bf2, O: 0xf06f67,
        F: 0x8ccf8a, Si: 0xb59c8b, P: 0xe9a64d, S: 0xe5cf63,
        Cl: 0x85c987, Br: 0x9b694f, I: 0x9a78bd, Xe: 0xb69ce5,
        Li:0xb76ec6,Na:0x9f87d5,K:0xb980dc,Ag:0xc4d0dc,Mg:0x57c6b0,Ca:0x52c8c0,Ba:0x38bcae,
        Zn:0x69a8cc,Al:0x91a7bb,Fe:0xe37c49,Cu:0xd08b53,Sn:0xabb9c5,Pb:0x8c9cae,Mn:0x9a7ce0,Cr:0x6bb98b
      };
      const atomRadii = {A:0.36,X:0.29,H:0.18,Be:0.27,B:0.28,C:0.3,N:0.29,O:0.3,F:0.27,Si:0.34,P:0.34,S:0.33,Cl:0.33,Br:0.35,I:0.37,Xe:0.38};
      const views = new Map();

      function vectorSlots(domainCount) {
        const points = {
          2:[[1,0,0],[-1,0,0]],
          3:[[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]],
          4:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],
          5:[[0,1,0],[0,-1,0],[1,0,0],[-0.5,0,0.866],[-0.5,0,-0.866]],
          6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
        };
        const entries = points[domainCount] || points[6];
        return entries.map(point => new THREE.Vector3(...point).normalize());
      }

      function lonePairIndices(domainCount, count, shape) {
        const name = (shape || "").toLowerCase();
        if (domainCount === 5) {
          if (name.includes("t-shaped")) return [2,3].slice(0,count);
          if (name.includes("linear")) return [2,3,4].slice(0,count);
          return [2,3,4,0,1].slice(0,count);
        }
        if (domainCount === 6) {
          if (name.includes("square planar")) return [4,5].slice(0,count);
          if (name.includes("square pyramidal")) return [4].slice(0,count);
          if (name.includes("linear") && count === 4) return [0,1,2,3];
          if (name.includes("t-shaped") && count === 3) return [2,3,4];
          if (count === 2) return [4,5];
          if (count === 1) return [4];
        }
        return Array.from({length:count},(_,index)=>index);
      }

      function moleculeGeometry(molecule) {
        const atoms = molecule.atoms || [];
        const centerIndex = Math.max(0,atoms.findIndex(atom=>atom.central));
        const center = atoms[centerIndex] || {};
        const connections = (molecule.bonds || []).map(([a,b,order]) => ({
          atomIndex:a===centerIndex?b:a,
          order,
          attached:a===centerIndex||b===centerIndex
        })).filter(connection=>connection.attached);
        const pairCount = center.lonePairs?.length ?? 0;
        const domainCount = Math.max(2,Math.min(6,connections.length+pairCount));
        const slots = vectorSlots(domainCount);
        const pairSlots = lonePairIndices(domainCount,pairCount,molecule.shape);
        const pairSet = new Set(pairSlots);
        let lonePairs = slots.filter((_,index)=>pairSet.has(index));
        let bonds = slots.filter((_,index)=>!pairSet.has(index)).slice(0,connections.length);

        if ((molecule.shape || "").toLowerCase().includes("bent") && connections.length === 2) {
          const angle = Number((molecule.angle || "").match(/\d+(?:\.\d+)?/)?.[0]) || 109.5;
          const halfAngle = THREE.MathUtils.degToRad(angle/2);
          bonds = [
            new THREE.Vector3(-Math.sin(halfAngle),0,Math.cos(halfAngle)),
            new THREE.Vector3(Math.sin(halfAngle),0,Math.cos(halfAngle))
          ];
          if (domainCount === 4 && pairCount === 2) {
            const pairAngle = Math.acos(THREE.MathUtils.clamp(1/(3*Math.cos(halfAngle)),-1,1));
            const pairZ = -Math.cos(pairAngle);
            const pairSide = Math.sin(pairAngle);
            lonePairs = [
              new THREE.Vector3(0,pairSide,pairZ),
              new THREE.Vector3(0,-pairSide,pairZ)
            ];
          }
        }

        const positions = atoms.map(()=>new THREE.Vector3());
        const radii = atoms.map(atom=>atomRadii[atom.symbol] || 0.3);
        connections.forEach((connection,index)=>{
          const direction = bonds[index] || vectorSlots(6)[index];
          const bondLength = connection.atomIndex >= 0 && atoms[connection.atomIndex]?.symbol === "H" ? 1.3 : 1.55;
          positions[connection.atomIndex] = direction.clone().multiplyScalar(bondLength);
        });
        return {centerIndex,connections,positions,radii,lonePairs};
      }

      function makeTextSprite(text, color, size) {
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 128;
        const context = canvas.getContext("2d");
        context.font = "700 74px system-ui, sans-serif";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillStyle = color;
        context.fillText(text,128,64);
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false}));
        sprite.scale.set(size*2,size,1);
        return sprite;
      }

      function disposeGroup(group) {
        for (const child of [...group.children]) {
          group.remove(child);
          child.traverse(object=>{
            object.geometry?.dispose();
            if (object.material) {
              const materials = Array.isArray(object.material) ? object.material : [object.material];
              materials.forEach(material=>{
                material.map?.dispose();
                material.dispose();
              });
            }
          });
        }
      }

      function addBohrAtom(root, {symbol, shells}) {
        if (!Array.isArray(shells) || shells.some(count => !Number.isInteger(count) || count < 0)) {
          throw new Error("Bohr model requires non-negative integer shell populations.");
        }
        const nucleus = new THREE.Mesh(
          new THREE.SphereGeometry(0.31, 32, 24),
          new THREE.MeshStandardMaterial({color: atomColors[symbol] || 0xd98b61, roughness: 0.32, metalness: 0.08})
        );
        root.add(nucleus);
        const nucleusLabel = makeTextSprite(symbol, symbol === "H" ? "#172019" : "#ffffff", 0.34);
        nucleusLabel.position.z = 0.34;
        root.add(nucleusLabel);

        const shellGroups = [];
        const electronGeometry = new THREE.SphereGeometry(0.052, 14, 10);
        const electronMaterial = new THREE.MeshStandardMaterial({
          color: 0x78d6f0,
          emissive: 0x286b85,
          emissiveIntensity: 0.65,
          roughness: 0.28
        });
        shells.forEach((count, index) => {
          const radius = 0.62 + index * 0.28;
          const shell = new THREE.Group();
          shell.rotation.set(0.24 + index * 0.19, 0.18 + index * 0.27, index * 0.13);
          shell.add(new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.008, 8, 128),
            new THREE.MeshBasicMaterial({color: 0x9cad9d, transparent: true, opacity: 0.42})
          ));
          for (let electron = 0; electron < count; electron += 1) {
            const angle = -Math.PI / 2 + electron / Math.max(count, 1) * Math.PI * 2;
            const particle = new THREE.Mesh(electronGeometry, electronMaterial);
            particle.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
            shell.add(particle);
          }
          root.add(shell);
          shellGroups.push(shell);
        });
        const extent = shells.length ? 0.62 + (shells.length - 1) * 0.28 : 0.31;
        return {shellGroups, extent};
      }

      function createBohrView(container) {
        const renderer = new THREE.WebGLRenderer({alpha: true, antialias: true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        const canvas = renderer.domElement;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("tabindex", "0");
        container.insertBefore(canvas, container.firstChild);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0, 7.8);
        scene.add(new THREE.AmbientLight(0xffffff, 1.65));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
        keyLight.position.set(-3, 4, 6);
        scene.add(keyLight);
        const fillLight = new THREE.DirectionalLight(0x9ec9ff, 1.1);
        fillLight.position.set(4, -2, 3);
        scene.add(fillLight);
        const root = new THREE.Group();
        root.rotation.set(0.18, 0.28, 0);
        scene.add(root);
        let shellGroups = [];
        let dragging = null;
        let visible = false;
        let frame = 0;
        const draw = () => renderer.render(scene, camera);
        const resize = () => {
          const width = container.clientWidth;
          const height = container.clientHeight;
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          draw();
        };
        new ResizeObserver(resize).observe(container);
        const renderFrame = () => {
          frame = 0;
          if (!visible || document.hidden) return;
          shellGroups.forEach((shell, index) => {
            shell.rotation.z += 0.004 + index * 0.0007;
          });
          draw();
          frame = requestAnimationFrame(renderFrame);
        };
        const startAnimation = () => {
          if (visible && !document.hidden && !frame) frame = requestAnimationFrame(renderFrame);
        };
        const visibilityObserver = new IntersectionObserver(entries => {
          visible = entries.some(entry => entry.isIntersecting);
          if (visible) startAnimation();
          else if (frame) {
            cancelAnimationFrame(frame);
            frame = 0;
          }
        });
        visibilityObserver.observe(container);
        document.addEventListener("visibilitychange", () => {
          if (document.hidden && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
          } else startAnimation();
        });
        canvas.addEventListener("pointerdown", event => {
          dragging = {x: event.clientX, y: event.clientY};
          canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener("pointermove", event => {
          if (!dragging) return;
          root.rotation.y += (event.clientX - dragging.x) * 0.008;
          root.rotation.x = THREE.MathUtils.clamp(root.rotation.x + (event.clientY - dragging.y) * 0.008, -1.5, 1.5);
          dragging = {x: event.clientX, y: event.clientY};
          draw();
        });
        canvas.addEventListener("pointerup", () => { dragging = null; });
        canvas.addEventListener("pointercancel", () => { dragging = null; });
        canvas.addEventListener("wheel", event => {
          event.preventDefault();
          camera.position.z = THREE.MathUtils.clamp(camera.position.z + Math.sign(event.deltaY) * 0.35, 5.2, 12);
          draw();
        }, {passive: false});

        return {
          update(model) {
            if (!model) return;
            disposeGroup(root);
            const modelData = addBohrAtom(root, model);
            shellGroups = modelData.shellGroups;
            root.scale.setScalar(Math.min(1, 2.15 / (modelData.extent + 0.3)));
            canvas.setAttribute("aria-label", `${model.name} three-dimensional Bohr model with shell populations ${model.shells.join(", ")}`);
            draw();
            startAnimation();
          }
        };
      }

      function createView(container) {
        const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.setAttribute("role","img");
        renderer.domElement.setAttribute("aria-label","Three-dimensional molecule");
        container.replaceChildren(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36,1,0.1,100);
        camera.position.set(0,0,6);
        scene.add(new THREE.AmbientLight(0xffffff,1.8));
        const keyLight = new THREE.DirectionalLight(0xffffff,3.2);
        keyLight.position.set(-3,4,6);
        scene.add(keyLight);
        const fillLight = new THREE.DirectionalLight(0x9ec9ff,1.3);
        fillLight.position.set(4,-2,3);
        scene.add(fillLight);
        const root = new THREE.Group();
        root.rotation.set(0.18,0.3,0);
        scene.add(root);
        let moleculeLabel = "Interactive three-dimensional molecule";
        let dragging = null;

        function draw() {
          renderer.render(scene,camera);
        }

        function resize() {
          const width = container.clientWidth;
          const height = container.clientHeight;
          if (!width || !height) return;
          renderer.setSize(width,height,false);
          camera.aspect = width/height;
          camera.updateProjectionMatrix();
          draw();
        }

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        resize();

        renderer.domElement.addEventListener("pointerdown",event=>{
          dragging = {x:event.clientX,y:event.clientY};
          renderer.domElement.setPointerCapture(event.pointerId);
        });
        renderer.domElement.addEventListener("pointermove",event=>{
          if (!dragging) return;
          root.rotation.y += (event.clientX-dragging.x)*0.008;
          root.rotation.x = THREE.MathUtils.clamp(root.rotation.x+(event.clientY-dragging.y)*0.008,-1.5,1.5);
          dragging = {x:event.clientX,y:event.clientY};
          draw();
        });
        renderer.domElement.addEventListener("pointerup",()=>{dragging=null;});
        renderer.domElement.addEventListener("pointercancel",()=>{dragging=null;});
        renderer.domElement.addEventListener("wheel",event=>{
          event.preventDefault();
          camera.position.z = THREE.MathUtils.clamp(camera.position.z+Math.sign(event.deltaY)*0.35,3.2,9);
          draw();
        },{passive:false});

        return {
          update(state) {
            const molecule = state.molecule;
            if (!molecule) return;
            disposeGroup(root);
            const {centerIndex,connections,positions,radii,lonePairs} = moleculeGeometry(molecule);
            const centerPosition = positions[centerIndex];
            const moleculeName = `${molecule.name || "Molecule"} ${molecule.formula || ""}`.trim();
            moleculeLabel = `${moleculeName}, ${molecule.shape || "molecular shape"}; drag to rotate, scroll to zoom`;
            renderer.domElement.setAttribute("aria-label",moleculeLabel);
            container.setAttribute("aria-label",moleculeLabel);

            connections.forEach((connection,index)=>{
              const atomIndex = connection.atomIndex;
              const start = centerPosition.clone();
              const end = positions[atomIndex].clone();
              const direction = end.clone().sub(start).normalize();
              const perpendicular = new THREE.Vector3().crossVectors(direction,new THREE.Vector3(0,0,1));
              if (perpendicular.lengthSq()<0.01) perpendicular.set(0,1,0).cross(direction);
              perpendicular.normalize();
              const order = Math.max(1,Math.min(3,Number(connection.order)||1));
              const offsets = order===1 ? [0] : order===2 ? [-0.075,0.075] : [-0.13,0,0.13];
              offsets.forEach(offset=>{
                const bondStart = start.clone().add(direction.clone().multiplyScalar(radii[centerIndex]*0.72)).add(perpendicular.clone().multiplyScalar(offset));
                const bondEnd = end.clone().sub(direction.clone().multiplyScalar(radii[atomIndex]*0.72)).add(perpendicular.clone().multiplyScalar(offset));
                const length = bondStart.distanceTo(bondEnd);
                const bond = new THREE.Mesh(
                  new THREE.CylinderGeometry(0.052,0.052,length,14),
                  new THREE.MeshStandardMaterial({color:0xcbd3d0,roughness:0.4})
                );
                bond.position.copy(bondStart).add(bondEnd).multiplyScalar(0.5);
                bond.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),bondEnd.sub(bondStart).normalize());
                root.add(bond);
              });
            });

            (molecule.atoms || []).forEach((atom,index)=>{
              const color = atomColors[atom.symbol] || 0x9da5a2;
              const radius = radii[index]*(index===centerIndex?1.08:1);
              const sphere = new THREE.Mesh(
                new THREE.SphereGeometry(radius,32,24),
                new THREE.MeshStandardMaterial({color,roughness:0.31,metalness:0.02})
              );
              sphere.position.copy(positions[index]);
              root.add(sphere);

              const label = makeTextSprite(atom.symbol,"#ffffff",0.31);
              label.position.copy(positions[index]).add(new THREE.Vector3(0,0,radius*0.85+0.12));
              root.add(label);

              if (state.showPartialCharges && atom.partial) {
                const negative = atom.partial.includes("−");
                const charge = makeTextSprite(atom.partial,negative?"#8dd9ff":"#f2bf87",0.23);
                charge.position.copy(positions[index]).add(new THREE.Vector3(0,radius+0.28,radius*0.6));
                root.add(charge);
              }
            });

            if (state.showLonePairs) {
              lonePairs.forEach(direction=>{
                [0.64,0.86].forEach(distance=>{
                  const dot = new THREE.Mesh(
                    new THREE.SphereGeometry(0.095,18,14),
                    new THREE.MeshStandardMaterial({color:0xc7a6fa,emissive:0x5d398a,transparent:true,opacity:0.9})
                  );
                  dot.position.copy(centerPosition).addScaledVector(direction,distance);
                  root.add(dot);
                });
              });
            }

            if (state.showDipole && molecule.dipole) {
              const positive = [];
              const negative = [];
              (molecule.atoms || []).forEach((atom,index)=>{
                if (atom.partial?.includes("+")) positive.push(positions[index]);
                if (atom.partial?.includes("−")) negative.push(positions[index]);
              });
              if (positive.length && negative.length) {
                const average = points=>points.reduce((sum,point)=>sum.add(point),new THREE.Vector3()).multiplyScalar(1/points.length);
                const origin = average(positive);
                const direction = average(negative).sub(origin);
                const distance = direction.length();
                if (distance>0.08) {
                  direction.normalize();
                  root.add(new THREE.ArrowHelper(direction,origin,Math.min(distance,1.15),0xffcf70,0.22,0.14));
                  let crossDirection = new THREE.Vector3().crossVectors(direction,new THREE.Vector3(0,0,1));
                  if (crossDirection.lengthSq()<0.01) crossDirection.set(0,1,0).cross(direction);
                  crossDirection.normalize().multiplyScalar(0.1);
                  const crossGeometry = new THREE.BufferGeometry().setFromPoints([
                    origin.clone().sub(crossDirection),
                    origin.clone().add(crossDirection)
                  ]);
                  root.add(new THREE.Line(crossGeometry,new THREE.LineBasicMaterial({color:0xffcf70})));
                }
              }
            }
            draw();
          }
        };
      }

      function ionGeometry(ion) {
        const atomSymbols=Object.entries(ion.atoms).flatMap(([symbol,count])=>Array(count).fill(symbol));
        const positions=atomSymbols.map(()=>new THREE.Vector3());
        const bonds=[];
        const indexes=symbol=>atomSymbols.flatMap((item,index)=>item===symbol?[index]:[]);
        const link=(first,second)=>bonds.push([first,second]);
        const place=(index,x,y,z)=>positions[index].set(x,y,z);
        const atomIndex=(symbol,occurrence=0)=>indexes(symbol)[occurrence];

        if(ion.id==="CH3COO-") {
          const [firstCarbon,secondCarbon]=indexes("C");
          const [firstOxygen,secondOxygen]=indexes("O");
          const hydrogens=indexes("H");
          place(firstCarbon,-0.65,0,0);
          place(secondCarbon,0.65,0,0);
          place(firstOxygen,1.35,0.9,0);
          place(secondOxygen,1.35,-0.9,0);
          [[-1.1,0.75,0.7],[-1.1,-0.75,0.7],[-1.1,0,-0.9]].forEach((point,index)=>place(hydrogens[index],...point));
          link(firstCarbon,secondCarbon);
          link(secondCarbon,firstOxygen);
          link(secondCarbon,secondOxygen);
          hydrogens.forEach(index=>link(firstCarbon,index));
        } else if(ion.id==="C2O4-2") {
          const carbons=indexes("C");
          const oxygens=indexes("O");
          place(carbons[0],-0.58,0,0);
          place(carbons[1],0.58,0,0);
          [[-1.4,0.75,0],[-1.4,-0.75,0],[1.4,0.75,0],[1.4,-0.75,0]].forEach((point,index)=>place(oxygens[index],...point));
          link(carbons[0],carbons[1]);
          link(carbons[0],oxygens[0]);link(carbons[0],oxygens[1]);
          link(carbons[1],oxygens[2]);link(carbons[1],oxygens[3]);
        } else if(ion.id==="Cr2O7-2") {
          const chromium=indexes("Cr");
          const oxygens=indexes("O");
          place(chromium[0],-0.72,0,0);
          place(chromium[1],0.72,0,0);
          place(oxygens[0],0,0,0);
          [[-1.55,0.72,0],[-1.55,-0.72,0],[-1.45,0,0.9],[1.55,0.72,0],[1.55,-0.72,0],[1.45,0,-0.9]].forEach((point,index)=>place(oxygens[index+1],...point));
          link(chromium[0],oxygens[0]);link(chromium[1],oxygens[0]);
          [1,2,3].forEach(index=>link(chromium[0],oxygens[index]));
          [4,5,6].forEach(index=>link(chromium[1],oxygens[index]));
        } else if(atomSymbols.length===1) {
          place(0,0,0,0);
        } else {
          const centerSymbol=["C","N","S","P","Cr","Mn","Cl","Si","B","O","Fe","Cu","Zn","Al","Ba","Ca","Mg","Na","K","Li","Ag","Sn","Pb","Br","I","F","H"]
            .find(symbol=>indexes(symbol).length)||atomSymbols[0];
          const center=atomIndex(centerSymbol);
          const terminal=indexes(centerSymbol).slice(1).concat(atomSymbols.flatMap((symbol,index)=>symbol!==centerSymbol&&symbol!=="H"?[index]:[]));
          const hydrogens=indexes("H").filter(index=>index!==center);
          place(center,0,0,0);
          if(terminal.length===0) {
            const tetrahedral=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(point=>new THREE.Vector3(...point).normalize());
            hydrogens.forEach((index,position)=>{
              positions[index].copy(tetrahedral[position%tetrahedral.length]).multiplyScalar(1.25);
              link(center,index);
            });
          } else {
            let directions;
            if(terminal.length===1)directions=[new THREE.Vector3(1,0,0)];
            else if(terminal.length===2&&["NO2-","ClO2-"].includes(ion.id)) {
              const halfAngle=THREE.MathUtils.degToRad(ion.id==="NO2-"?57.5:60);
              directions=[new THREE.Vector3(-Math.sin(halfAngle),Math.cos(halfAngle),0),new THREE.Vector3(Math.sin(halfAngle),Math.cos(halfAngle),0)];
            } else if(terminal.length===2)directions=[new THREE.Vector3(1,0,0),new THREE.Vector3(-1,0,0)];
            else if(terminal.length===3&&!["SO3-2","ClO3-"].includes(ion.id))directions=[new THREE.Vector3(1,0,0),new THREE.Vector3(-0.5,0.866,0),new THREE.Vector3(-0.5,-0.866,0)];
            else directions=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(point=>new THREE.Vector3(...point).normalize());
            terminal.forEach((index,position)=>{
              positions[index].copy(directions[position%directions.length]).multiplyScalar(1.42);
              link(center,index);
            });
            const oxygens=indexes("O").filter(index=>index!==center);
            hydrogens.forEach((index,position)=>{
              const oxygen=oxygens[position%Math.max(1,oxygens.length)];
              if(oxygen!==undefined) {
                const outward=positions[oxygen].clone().normalize();
                positions[index].copy(positions[oxygen]).addScaledVector(outward,0.76);
                link(oxygen,index);
              } else {
                const direction=directions[(terminal.length+position)%directions.length];
                positions[index].copy(direction).multiplyScalar(1.25);
                link(center,index);
              }
            });
          }
        }
        return {atomSymbols,positions,bonds};
      }

      function renderIonLewis(ion, geometry, label) {
        const svgNamespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNamespace, "svg");
        svg.setAttribute("viewBox", "0 0 520 230");
        svg.setAttribute("class", "ion-lewis-svg");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", `${label} Lewis diagram`);

        const makeNode = (name, attributes = {}, text = "") => {
          const node = document.createElementNS(svgNamespace, name);
          Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
          if (text) node.textContent = text;
          return node;
        };

        const { atomSymbols, positions, bonds } = geometry;

        const valence = {
          H: 1, Li: 1, Na: 1, K: 1, Ag: 1, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Al: 3, Fe: 2, Cu: 1,
          Sn: 2, Pb: 2, C: 4, N: 5, O: 6, F: 7, Cl: 7, Br: 7, I: 7, Si: 4, P: 5, S: 6, Mn: 7, Cr: 6
        };

        const doubleBonds = {
          "NO2-": [[0, 1]], "NO3-": [[0, 1]], "HCO3-": [[1, 4]], "CH3COO-": [[1, 5]],
          "ClO2-": [[0, 1]], "ClO3-": [[0, 1]], "ClO4-": [[0, 1], [0, 2], [0, 3]],
          "MnO4-": [[0, 1], [0, 2], [0, 3]], "CO3-2": [[0, 1]], "SO3-2": [[0, 1]],
          "SO4-2": [[0, 1], [0, 2]], "HSO4-": [[1, 4], [1, 5]], "HPO4-2": [[1, 3]],
          "H2PO4-": [[2, 5]], "PO4-3": [[0, 1]], "C2O4-2": [[0, 2], [1, 4]],
          "CrO4-2": [[0, 1], [0, 2]], "Cr2O7-2": [[0, 3], [1, 6]]
        };

        const tripleBonds = { "CN-": [[0, 1]] };

        const formalCharges = {
          "NH4+": [[0, 1]], "H3O+": [[3, 1]], "OH-": [[0, -1]], "CN-": [[0, -1]],
          "NO2-": [[2, -1]], "NO3-": [[0, 1], [2, -1], [3, -1]], "HCO3-": [[3, -1]],
          "CH3COO-": [[6, -1]], "ClO-": [[1, -1]], "ClO2-": [[2, -1]],
          "ClO3-": [[0, 1], [2, -1], [3, -1]], "ClO4-": [[4, -1]], "MnO4-": [[4, -1]],
          "CO3-2": [[2, -1], [3, -1]], "SO3-2": [[2, -1], [3, -1]], "SO4-2": [[3, -1], [4, -1]],
          "HSO4-": [[3, -1]], "HPO4-2": [[4, -1], [5, -1]], "H2PO4-": [[6, -1]],
          "PO4-3": [[2, -1], [3, -1], [4, -1]], "C2O4-2": [[3, -1], [5, -1]],
          "CrO4-2": [[3, -1], [4, -1]],
          "Cr2O7-2": [[0, 1], [1, 1], [4, -1], [5, -1], [7, -1], [8, -1]],
          "O2-2": [[0, -1], [1, -1]]
        };

        const charges = new Map(formalCharges[ion.id] || []);
        if (atomSymbols.length === 1) charges.set(0, ion.charge);

        const bondOrderFor = (first, second) => {
          const pair = [first, second].sort((a, b) => a - b);
          if ((tripleBonds[ion.id] || []).some(c => c[0] === pair[0] && c[1] === pair[1])) return 3;
          if ((doubleBonds[ion.id] || []).some(c => c[0] === pair[0] && c[1] === pair[1])) return 2;
          return 1;
        };

        const bondOrders = bonds.map(([first, second]) => bondOrderFor(first, second));

        const formalChargeTotal = [...charges.values()].reduce((sum, charge) => sum + charge, 0);
        if (formalChargeTotal !== ion.charge) {
          throw new Error(`Lewis structure charges do not sum to ${ion.charge} for ${ion.formula}.`);
        }

        // Number of lone PAIRS on each atom
        const loneElectrons = atomSymbols.map((symbol, index) => {
          if (atomSymbols.length === 1) {
            // Hydride (H-) has 2 valence electrons (a duet), so it gets 1 lone pair
            if (symbol === "H" && ion.charge === -1) return 1;
            return ion.charge < 0 ? 4 : 0;
          }
          const pairBondOrder = bonds.reduce(
            (sum, [first, second], bondIndex) =>
              sum + ((first === index || second === index) ? bondOrders[bondIndex] : 0),
            0
          );
          const electronCount = (valence[symbol] ?? 0) - (charges.get(index) || 0) - pairBondOrder;
          if (electronCount < 0 || electronCount > 8 || electronCount % 2 !== 0) {
            throw new Error(`Could not make a whole-pair Lewis diagram for ${ion.formula} at ${symbol}.`);
          }
          return electronCount / 2;
        });

        const projected = positions.map(
          position => new THREE.Vector2(position.x + position.z * 0.3, -position.y - position.z * 0.22)
        );
        const maxX = Math.max(...projected.map(point => Math.abs(point.x)), 0.5);
        const maxY = Math.max(...projected.map(point => Math.abs(point.y)), 0.5);
        const scale = Math.min(145 / maxX, 64 / maxY, 72);
        const centerX = 260;
        const centerY = 114;
        const atomPoints = projected.map(point => ({ x: centerX + point.x * scale, y: centerY + point.y * scale }));

        const bounds = atomPoints.reduce((result, point) => ({
          left: Math.min(result.left, point.x),
          right: Math.max(result.right, point.x),
          top: Math.min(result.top, point.y),
          bottom: Math.max(result.bottom, point.y)
        }), { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity });

        const bracketLeft = Math.max(26, bounds.left - 34);
        const bracketRight = Math.min(494, bounds.right + 34);
        const bracketTop = Math.max(25, bounds.top - 27);
        const bracketBottom = Math.min(204, bounds.bottom + 27);

        svg.append(
          makeNode("path", {
            d: `M ${bracketLeft + 10} ${bracketTop} H ${bracketLeft} V ${bracketBottom} H ${bracketLeft + 10}`,
            class: "ion-lewis-bracket"
          }),
          makeNode("path", {
            d: `M ${bracketRight - 10} ${bracketTop} H ${bracketRight} V ${bracketBottom} H ${bracketRight - 10}`,
            class: "ion-lewis-bracket"
          })
        );

        bonds.forEach(([first, second], bondIndex) => {
          const start = atomPoints[first];
          const end = atomPoints[second];
          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const length = Math.hypot(dx, dy) || 1;
          const perpendicular = { x: -dy / length, y: dx / length };
          const order = bondOrders[bondIndex];
          const offsets = order === 1 ? [0] : order === 2 ? [-3, 3] : [-5, 0, 5];
          offsets.forEach(offset => svg.append(makeNode("line", {
            x1: start.x + perpendicular.x * offset,
            y1: start.y + perpendicular.y * offset,
            x2: end.x + perpendicular.x * offset,
            y2: end.y + perpendicular.y * offset,
            class: "ion-lewis-bond"
          })));
        });

        atomSymbols.forEach((symbol, index) => {
          const point = atomPoints[index];
          const connectedAngles = bonds.flatMap(([first, second]) => {
            if (first !== index && second !== index) return [];
            const other = atomPoints[first === index ? second : first];
            return [Math.atan2(other.y - point.y, other.x - point.x)];
          });

          const candidates = [
            -Math.PI / 2, 0, Math.PI / 2, Math.PI,
            Math.PI / 4, 3 * Math.PI / 4, -Math.PI / 4, -3 * Math.PI / 4
          ]
            .map(angle => ({
              angle,
              clearance: connectedAngles.length
                ? Math.min(...connectedAngles.map(other =>
                    Math.abs(Math.atan2(Math.sin(angle - other), Math.cos(angle - other)))))
                : Math.PI
            }))
            .sort((first, second) => second.clearance - first.clearance);

          for (let pair = 0; pair < loneElectrons[index]; pair++) {
            const angle = candidates[pair % candidates.length].angle;
            const distance = 16 + Math.floor(pair / candidates.length) * 7;
            const cx = point.x + Math.cos(angle) * distance;
            const cy = point.y + Math.sin(angle) * distance;
            const tangentX = Math.cos(angle + Math.PI / 2) * 2.1;
            const tangentY = Math.sin(angle + Math.PI / 2) * 2.1;
            svg.append(
              makeNode("circle", { cx: cx - tangentX, cy: cy - tangentY, r: 1.75, class: "ion-lewis-dot" }),
              makeNode("circle", { cx: cx + tangentX, cy: cy + tangentY, r: 1.75, class: "ion-lewis-dot" })
            );
          }

          svg.append(makeNode("text", { x: point.x, y: point.y, class: "ion-lewis-atom" }, symbol));
        });

        const chargeText = ion.charge === 1 ? "+"
          : ion.charge === -1 ? "−"
          : `${Math.abs(ion.charge)}${ion.charge > 0 ? "+" : "−"}`;

        svg.append(makeNode("text", { x: bracketRight + 5, y: bracketTop + 5, class: "ion-lewis-charge" }, chargeText));

        const stage = document.getElementById("ionLewisStage");
        stage.replaceChildren(svg);
        stage.setAttribute("aria-label", `${label} Lewis electron-dot diagram`);
        document.getElementById("ionLewisFormula").textContent = ion.formula;
      }
      function createIonView(container) {
        const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
        renderer.outputColorSpace=THREE.SRGBColorSpace;
        renderer.toneMapping=THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure=1.12;
        const canvas=renderer.domElement;
        canvas.setAttribute("role","img");
        container.replaceChildren(canvas);
        const scene=new THREE.Scene();
        const camera=new THREE.PerspectiveCamera(36,1,0.1,100);
        camera.position.set(0,0,6);
        scene.add(new THREE.AmbientLight(0xffffff,1.8));
        const keyLight=new THREE.DirectionalLight(0xffffff,3.2);
        keyLight.position.set(-3,4,6);
        scene.add(keyLight);
        const fillLight=new THREE.DirectionalLight(0x9ec9ff,1.3);
        fillLight.position.set(4,-2,3);
        scene.add(fillLight);
        const root=new THREE.Group();
        root.rotation.set(0.2,0.35,0);
        scene.add(root);
        let dragging=null;
        const draw=()=>renderer.render(scene,camera);
        const resize=()=>{
          const width=container.clientWidth;
          const height=container.clientHeight;
          if(!width||!height)return;
          renderer.setSize(width,height,false);
          camera.aspect=width/height;
          camera.updateProjectionMatrix();
          draw();
        };
        new ResizeObserver(resize).observe(container);
        resize();
        canvas.addEventListener("pointerdown",event=>{
          dragging={x:event.clientX,y:event.clientY};
          canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener("pointermove",event=>{
          if(!dragging)return;
          root.rotation.y+=(event.clientX-dragging.x)*0.008;
          root.rotation.x=THREE.MathUtils.clamp(root.rotation.x+(event.clientY-dragging.y)*0.008,-1.5,1.5);
          dragging={x:event.clientX,y:event.clientY};
          draw();
        });
        canvas.addEventListener("pointerup",()=>{dragging=null;});
        canvas.addEventListener("pointercancel",()=>{dragging=null;});
        canvas.addEventListener("wheel",event=>{
          event.preventDefault();
          camera.position.z=THREE.MathUtils.clamp(camera.position.z+Math.sign(event.deltaY)*0.35,3.2,9);
          draw();
        },{passive:false});
        return {
          update({ion,label,description,bohr}) {
            disposeGroup(root);
            const {atomSymbols,positions,bonds}=ionGeometry(ion);
            renderIonLewis(ion,{atomSymbols,positions,bonds},label);
            canvas.setAttribute("aria-label",`${label}. ${description}`);
            if(atomSymbols.length===1&&bohr) {
              const modelData=addBohrAtom(root,bohr);
              root.scale.setScalar(Math.min(1.42/(modelData.extent+0.3),2.1));
              draw();
              return;
            }
            const radii=atomSymbols.map(symbol=>atomRadii[symbol]||0.3);
            const modelExtent=Math.max(...positions.map((position,index)=>position.length()+radii[index]));
            root.scale.setScalar(THREE.MathUtils.clamp(1.42/modelExtent,0.82,2.1));
            bonds.forEach(([first,second])=>{
              const start=positions[first].clone();
              const end=positions[second].clone();
              const direction=end.clone().sub(start).normalize();
              const bondStart=start.addScaledVector(direction,radii[first]*0.72);
              const bondEnd=end.addScaledVector(direction,-radii[second]*0.72);
              const length=bondStart.distanceTo(bondEnd);
              const bond=new THREE.Mesh(
                new THREE.CylinderGeometry(0.045,0.045,length,14),
                new THREE.MeshStandardMaterial({color:0xcbd3d0,roughness:0.4})
              );
              bond.position.copy(bondStart).add(bondEnd).multiplyScalar(0.5);
              bond.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),bondEnd.sub(bondStart).normalize());
              root.add(bond);
            });
            atomSymbols.forEach((symbol,index)=>{
              const radius=radii[index];
              const sphere=new THREE.Mesh(
                new THREE.SphereGeometry(radius,32,24),
                new THREE.MeshStandardMaterial({color:atomColors[symbol]||0x9da5a2,roughness:0.29,metalness:0.04})
              );
              sphere.position.copy(positions[index]);
              root.add(sphere);
              const labelSprite=makeTextSprite(symbol,"#ffffff",0.26);
              labelSprite.position.copy(positions[index]).add(new THREE.Vector3(0,0,radius*0.9+0.12));
              root.add(labelSprite);
            });
            draw();
          }
        };
      }

      for (const container of modelContainers) {
        try {
          views.set(container.id,createView(container));
        } catch (error) {
          showLoadError(container,error);
        }
      }
      window.addEventListener("molecule3d:update",event=>{
        views.get(event.detail?.target)?.update(event.detail);
      });
      let bohrView = null;
      try {
        bohrView = createBohrView(bohrModelContainer);
        bohrView.update(window.bohrModelData);
      } catch (error) {
        showBohrModelError(error);
      }
      window.addEventListener("bohr3d:update", event => bohrView?.update(event.detail));
      let ionView=null;
      try {
        ionView=createIonView(ionModelContainer);
      } catch(error) {
        showIonModelError(error);
      }
      window.addEventListener("ion3d:update",event=>ionView?.update(event.detail));
      window.dispatchEvent(new Event("ion3d:ready"));
      window.dispatchEvent(new Event("molecule3d:ready"));
    } catch (error) {
      modelContainers.forEach(container=>showLoadError(container,error));
      showIonModelError(error);
      showBohrModelError(error);
    }
  