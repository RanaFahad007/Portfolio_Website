      document.addEventListener("DOMContentLoaded", function () {
        /* ---------------- NAV HIDE + TO TOP ---------------- */
        var lastY = window.scrollY;
        var navbar = document.getElementById("navbar");
        var toTop = document.getElementById("toTop");
        window.addEventListener("scroll", function () {
          var y = window.scrollY;
          if (y > lastY && y > 200) {
            navbar.classList.add("hide");
          } else {
            navbar.classList.remove("hide");
          }
          lastY = y;
          if (y > 600) {
            toTop.classList.add("show");
          } else {
            toTop.classList.remove("show");
          }
        });
        toTop.addEventListener("click", function () {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });

        /* ---------------- TYPED ROLE ROTATOR ---------------- */
        var roles = [
          "Full Stack MERN Developer",
          "Flutter & Firebase Developer",
          "AI & Machine Learning Enthusiast",
          "Computer Science Student",
        ];
        var roleEl = document.getElementById("typedRole");
        var ri = 0;
        function typeRole() {
          var word = roles[ri];
          var i = 0;
          roleEl.textContent = "";
          var typer = setInterval(function () {
            roleEl.textContent += word[i];
            i++;
            if (i >= word.length) {
              clearInterval(typer);
              setTimeout(eraseRole, 1700);
            }
          }, 55);
        }
        function eraseRole() {
          var eraser = setInterval(function () {
            var t = roleEl.textContent;
            roleEl.textContent = t.slice(0, -1);
            if (roleEl.textContent.length === 0) {
              clearInterval(eraser);
              ri = (ri + 1) % roles.length;
              setTimeout(typeRole, 300);
            }
          }, 28);
        }
        setTimeout(typeRole, 600);

        /* ---------------- CONTACT FORM ---------------- */
        var form = document.getElementById("contactForm");
        var note = document.getElementById("formNote");
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          note.textContent =
            "Thanks — your message has been sent. I'll reply within 24 hours.";
          if (window.gsap) {
            gsap.fromTo(
              note,
              { opacity: 0, y: 6 },
              { opacity: 1, y: 0, duration: 0.5 },
            );
          }
          form.reset();
        });

        /* ---------------- GSAP SCROLL REVEALS (subtle) ---------------- */
        if (window.gsap && window.ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger);
          gsap.utils.toArray(".reveal").forEach(function (el, i) {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%" },
            });
          });
          gsap.from(".hero-text > *", {
            opacity: 0,
            y: 20,
            stagger: 0.12,
            duration: 0.9,
            ease: "power2.out",
            delay: 0.2,
          });
          gsap.from(".photo-frame", {
            opacity: 0,
            scale: 0.92,
            duration: 1,
            ease: "power2.out",
            delay: 0.3,
          });
        } else {
          document.querySelectorAll(".reveal").forEach(function (el) {
            el.style.opacity = 1;
            el.style.transform = "none";
          });
        }

        /* ---------------- SUBTLE PARTICLE BACKGROUND (Three.js) ---------------- */
        try {
          var canvas = document.getElementById("bg-canvas");
          var renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true,
          });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          renderer.setSize(window.innerWidth, window.innerHeight);

          var scene = new THREE.Scene();
          var camera = new THREE.PerspectiveCamera(
            55,
            window.innerWidth / window.innerHeight,
            0.1,
            1000,
          );
          camera.position.z = 50;

          var count = 260;
          var positions = new Float32Array(count * 3);
          for (var i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 160;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 160;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 120;
          }
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
          var mat = new THREE.PointsMaterial({
            color: 0x37e0f2,
            size: 0.7,
            transparent: true,
            opacity: 0.35,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          var points = new THREE.Points(geo, mat);
          scene.add(points);

          var mouseX = 0,
            mouseY = 0;
          window.addEventListener("mousemove", function (e) {
            mouseX = e.clientX / window.innerWidth - 0.5;
            mouseY = e.clientY / window.innerHeight - 0.5;
          });
          window.addEventListener("resize", function () {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
          });

          var clock = new THREE.Clock();
          function animate() {
            requestAnimationFrame(animate);
            var t = clock.getElapsedTime();
            points.rotation.y = t * 0.015;
            points.rotation.x = t * 0.008;
            camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
            camera.position.y += (-mouseY * 4 - camera.position.y) * 0.02;
            camera.lookAt(scene.position);
            renderer.render(scene, camera);
          }
          animate();
        } catch (err) {
          console.warn("Particle background skipped:", err);
        }
      });
