// Manomètre 3D. Sans WebGL ou sans three.js, le dessin SVG reste affiché.
if (window.THREE)
  (async () => {
    const box = document.getElementById("v"),
      still = matchMedia("(prefers-reduced-motion:reduce)");
    let R;
    try {
      R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    try {
      await Promise.race([
        document.fonts.load("600 25px Saira", "0"),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    } catch {}
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.outputEncoding = THREE.sRGBEncoding;
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFSoftShadowMap;
    const S = new THREE.Scene(),
      cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50),
      M = (g, m, p = G) => {
        const o = new THREE.Mesh(g, m);
        o.castShadow = o.receiveShadow = true;
        p.add(o);
        return o;
      },
      G = new THREE.Group();
    S.add(G);
    // studio : panneaux lumineux reflétés par le métal
    {
      const e = new THREE.Scene();
      e.background = new THREE.Color(0.36, 0.365, 0.385);
      const pan = (x, y, z, w, h, c) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(c, c, c), side: 2 }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        e.add(m);
      };
      pan(-5, 5, 4, 5, 4, 2.6);
      pan(6, 1, 3, 2, 7, 2);
      pan(0, -6, 2, 9, 3, 0.12);
      pan(-6, -2, 1, 2, 6, 0.15);
      pan(2, 6, -3, 7, 2, 1.8);
      pan(0, 1, 8, 2, 5, 0.25);
      const pm = new THREE.PMREMGenerator(R);
      S.environment = pm.fromScene(e, 0.02).texture;
    }
    const sun = new THREE.DirectionalLight(0xffffff, 1.75);
    sun.position.set(-3, 4.5, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.radius = 6;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, far: 16 });
    S.add(sun);
    const std = (color, metalness, roughness) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(color).convertSRGBToLinear(),
          metalness,
          roughness,
        }),
      steel = std("#eef0f6", 1, 0.13),
      brass = std("#d9a441", 1, 0.24),
      orange = std("#E95903", 0, 0.38),
      navy = std("#2A2E7D", 0.2, 0.3);
    const lathe = (pts, m) => {
      const g = new THREE.LatheGeometry(
        pts.map((p) => new THREE.Vector2(...p)),
        128,
      );
      g.rotateX(Math.PI / 2);
      const o = M(g, m);
      m.side = 2;
      return o;
    };
    lathe(
      [
        [0, -0.42],
        [0.92, -0.42],
        [1.0, -0.38],
        [1.04, -0.3],
        [1.04, 0.08],
        [1.13, 0.1],
        [1.18, 0.15],
        [1.19, 0.22],
        [1.17, 0.29],
        [1.12, 0.33],
        [1.07, 0.33],
        [1.03, 0.3],
        [1.01, 0.24],
        [1.01, 0.1],
      ],
      steel,
    );
    // cadran
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1400;
    {
      const c = cv.getContext("2d");
      c.fillStyle = "#fff";
      c.fillRect(0, 0, 1400, 1400);
      c.translate(700, 700);
      c.scale(1400 / 342, 1400 / 342);
      const at = (v, a = ((135 + 27 * v) * Math.PI) / 180) => [Math.cos(a), Math.sin(a)];
      c.strokeStyle = "#2A2E7D";
      for (let i = 0; i <= 50; i++) {
        const [x, y] = at(i / 5),
          b = i % 5 === 0;
        c.lineWidth = b ? 4.4 : 1.7;
        c.beginPath();
        c.moveTo(x * (b ? 126 : 140), y * (b ? 126 : 140));
        c.lineTo(x * 153, y * 153);
        c.stroke();
      }
      c.strokeStyle = "#E95903";
      c.lineWidth = 7;
      c.beginPath();
      c.arc(0, 0, 161, ((135 + 216) * Math.PI) / 180, ((135 + 270) * Math.PI) / 180);
      c.stroke();
      c.fillStyle = "#2A2E7D";
      c.font = "600 27px Saira,sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (let v = 0; v <= 10; v += 2) {
        const [x, y] = at(v);
        c.fillText(v, x * 106, y * 106);
      }
      c.font = "600 19px Saira,sans-serif";
      c.fillText("bar", 0, 52);
      c.translate(-55, 72);
      c.scale(110 / 268, 110 / 268);
      c.translate(1, -47);
      document.querySelectorAll("#logo path").forEach((p, i) => {
        c.fillStyle = i ? "#E95903" : "#2A2E7D";
        c.fill(new Path2D(p.getAttribute("d")), "evenodd");
      });
    }
    const tx = new THREE.CanvasTexture(cv);
    tx.encoding = THREE.sRGBEncoding;
    tx.anisotropy = R.capabilities.getMaxAnisotropy();
    const dial = M(
      new THREE.CircleGeometry(1.02, 128),
      new THREE.MeshStandardMaterial({ map: tx, roughness: 1, envMapIntensity: 0.55 }),
    );
    dial.position.z = 0.1;
    dial.castShadow = false;
    // aiguille
    const N = new THREE.Group();
    N.position.z = 0.17;
    G.add(N);
    {
      const h = new THREE.Shape();
      h.moveTo(-0.045, -0.24);
      h.lineTo(-0.018, 0.74);
      h.lineTo(0, 0.82);
      h.lineTo(0.018, 0.74);
      h.lineTo(0.045, -0.24);
      M(
        new THREE.ExtrudeGeometry(h, {
          depth: 0.018,
          bevelEnabled: true,
          bevelSize: 0.006,
          bevelThickness: 0.006,
          bevelSegments: 2,
        }),
        orange,
        N,
      );
      const k = M(new THREE.CylinderGeometry(0.085, 0.1, 0.08, 48), navy, N);
      k.rotation.x = Math.PI / 2;
      k.position.z = 0.03;
      const j = M(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 32), steel, N);
      j.rotation.x = Math.PI / 2;
      j.position.z = 0.078;
    }
    // verre bombé
    {
      const g = new THREE.SphereGeometry(4.2, 64, 24, 0, Math.PI * 2, 0, Math.asin(1.04 / 4.2));
      g.rotateX(Math.PI / 2);
      const m = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.035,
          roughness: 0.02,
          metalness: 0,
          clearcoat: 0,
          envMapIntensity: 1,
          depthWrite: false,
        }),
        o = M(g, m);
      o.position.z = 0.4 - 4.2;
      o.castShadow = o.receiveShadow = false;
    }
    // raccord laiton
    const cyl = (r1, r2, h, y, m, n = 64) => {
      const o = M(new THREE.CylinderGeometry(r1, r2, h, n), m);
      o.position.set(0, y, -0.12);
      if (n === 6) m.flatShading = false;
      return o;
    };
    cyl(0.2, 0.2, 0.3, -1.13, brass);
    cyl(0.31, 0.31, 0.24, -1.36, brass, 6);
    cyl(0.2, 0.2, 0.3, -1.6, brass);
    for (let i = 0; i < 6; i++) {
      const o = M(new THREE.TorusGeometry(0.2, 0.02, 12, 64), brass);
      o.rotation.x = Math.PI / 2;
      o.position.set(0, -1.52 - i * 0.04, -0.12);
    }
    cyl(0.27, 0.27, 0.2, -1.83, steel, 6);
    // flexible orange qui passe derrière et remonte
    const V = (...a) => new THREE.Vector3(...a),
      path = new THREE.CatmullRomCurve3([
        V(0, -1.85, -0.12),
        V(0, -2.1, -0.14),
        V(0.28, -2.42, -0.3),
        V(0.95, -2.3, -0.6),
        V(1.5, -1.5, -0.85),
        V(1.45, -0.3, -1),
        V(0.9, 0.75, -1.05),
        V(0, 1.25, -1.05),
        V(-0.95, 1.1, -1),
        V(-1.5, 0.4, -0.85),
        V(-1.62, -0.45, -0.6),
        V(-1.6, -0.95, -0.42),
      ]);
    M(new THREE.TubeGeometry(path, 260, 0.135, 28), orange);
    {
      const e = path.getPoint(1),
        d = path.getTangent(1),
        q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d),
        add = (r, h, k, m, n) => {
          const o = M(new THREE.CylinderGeometry(r, r, h, n), m);
          o.quaternion.copy(q);
          o.position.copy(e).addScaledVector(d, k);
        };
      add(0.17, 0.22, 0.04, steel, 48);
      add(0.2, 0.16, 0.22, brass, 6);
      add(0.12, 0.2, 0.38, brass, 48);
    }
    // ombre portée sur le fond blanc
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ color: 0x2a2e7d, opacity: 0.1 }),
    );
    wall.position.z = -1.75;
    wall.receiveShadow = true;
    S.add(wall);
    G.position.y = 0.5;
    const cn = R.domElement;
    cn.setAttribute("aria-hidden", "true");
    box.append(cn);
    box.classList.add("on");
    let W = 0,
      H = 0,
      tx0 = -0.42,
      ty0 = 0.1,
      dx = 0,
      dy = 0,
      rx = 0,
      ry = 0,
      val = 0,
      vel = 0,
      on = true,
      last = 0,
      id = 0,
      drag = null;
    const size = () => {
      W = cn.clientWidth;
      H = cn.clientHeight;
      if (!W || !H) return;
      R.setSize(W, H, false);
      cam.aspect = W / H;
      const f = Math.tan((14 * Math.PI) / 180);
      cam.position.set(0, 0, Math.max(2.6 / f, 2.1 / f / cam.aspect));
      cam.updateProjectionMatrix();
      kick();
    };
    const frame = (now) => {
      id = 0;
      const d = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      const q = still.matches;
      if (q) {
        val = 6.5;
        vel = 0;
      } else
        for (let i = 0; i < 4; i++) {
          vel += (((6.5 - val) * 38 - vel * 5.2) * d) / 4;
          val += (vel * d) / 4;
        }
      const w = q ? 0 : Math.sin(now / 1700) * 0.07;
      ry += (tx0 + dx + w - ry) * (q ? 1 : 0.09);
      rx += (ty0 + dy + (q ? 0 : Math.sin(now / 2300) * 0.025) - rx) * (q ? 1 : 0.09);
      G.rotation.set(rx, ry, 0);
      N.rotation.z = ((135 - 27 * val) * Math.PI) / 180;
      R.render(S, cam);
      if (on && !q) kick();
    };
    const kick = () => {
      if (!id) id = requestAnimationFrame(frame);
    };
    const hero = document.getElementById("haut");
    hero.addEventListener("pointermove", (e) => {
      if (drag) {
        dx = Math.max(-1.1, Math.min(1.9, drag.dx + (e.clientX - drag.x) / 170));
        dy = Math.max(-0.7, Math.min(0.6, drag.dy + (e.clientY - drag.y) / 220));
      } else if (e.pointerType === "mouse" && !still.matches) {
        const b = hero.getBoundingClientRect();
        dx = ((e.clientX - b.left) / b.width - 0.5) * 0.75;
        dy = ((e.clientY - b.top) / b.height - 0.5) * 0.4;
      } else return;
      kick();
    });
    cn.addEventListener("pointerdown", (e) => {
      drag = { x: e.clientX, y: e.clientY, dx, dy };
      try {
        cn.setPointerCapture(e.pointerId);
      } catch {}
    });
    for (const x of ["pointerup", "pointercancel"]) cn.addEventListener(x, () => (drag = null));
    const ro = new ResizeObserver(size);
    ro.observe(cn);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) kick();
    });
    io.observe(cn);
    still.addEventListener("change", kick);
    cn.addEventListener("webglcontextlost", () => {
      on = false;
      box.classList.remove("on");
      cn.remove();
    });
  })();
